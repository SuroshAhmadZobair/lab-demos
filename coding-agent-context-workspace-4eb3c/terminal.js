window.loadTerminal = async function () {
  const buffers = {};
  for (const [key, [mime, encoded]] of Object.entries(window.pythonFiles)) {
    const bytes = Uint8Array.fromBase64 ? Uint8Array.fromBase64(encoded) : Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
    buffers[key] = URL.createObjectURL(new Blob([bytes], { type: mime }));
  }
  window.pythonFiles = null;
  const encoder = new TextEncoder();
  let python;
  try {
    python = await loadPyodide({
      ...buffers,
      indexURL: new URL("./runtime/", location.href).href,
    });
  } finally {
    Object.values(buffers).forEach(url => URL.revokeObjectURL(url));
  }
  window.terminalFiles["/quick-order/.tenx/log/activity.jsonl"] ??= "";
  for (const [path, content] of Object.entries(window.terminalFiles)) {
    python.FS.mkdirTree(path.slice(0, path.lastIndexOf("/")));
    python.FS.writeFile(path, encoder.encode(content));
  }
  python.runPython(`
    import os, sys
    sys.path.insert(0, "/lib/tenxpy")
    os.chdir("/quick-order")
    from tenx.cli import main
    from tenx.artifacts import load_harness, derived_status
    from pathlib import Path
    import json
    from contextlib import redirect_stdout, redirect_stderr
    from io import StringIO

    ROOT = Path("/quick-order")

    from tenx.yamlite import load_frontmatter
    from tenx.artifacts import ID_RE, TYPE_PREFIX, TYPE_DIRS, STATUSES, TICKET_STATUSES, slugify

    from tenx.yamlite import dump_frontmatter
    import re
    def merge_tickets(batch):
        docs = {}
        tickets = {}
        for source in batch:
            meta, body, error = load_frontmatter(source)
            if error: raise ValueError(error)
            key = meta.get("id","")
            if key in docs or key in tickets: raise ValueError("Duplicate ID "+key)
            if meta.get("type") == "ticket":
                if not re.fullmatch("SPC-[0-9]{3}-T[0-9]+",key):
                    raise ValueError("Use a ticket ID like SPC-001-T2.")
                tickets[key] = (meta, body.strip())
            else:
                docs[key] = source
        for key,(item,body) in tickets.items():
            parent = key.split("-T")[0]
            if parent not in docs:
                existing = load_harness(ROOT).get(parent)
                if not existing: raise ValueError("Import "+parent+" with its tickets.")
                docs[parent] = existing.path.read_text()
            spec, text, error = load_frontmatter(docs[parent])
            items = spec.setdefault("tickets",[])
            item.pop("type")
            for pos, entry in enumerate(items):
                if entry.get("id")==key:
                    items[pos].update(item)
                    break
            else:
                items.append(item)
            if body:
                start, end = "<!-- "+key+" -->", "<!-- /"+key+" -->"
                block = start+chr(10)+body+chr(10)+end
                if start in text and end in text:
                    text = text.split(start)[0]+block+text.split(end,1)[1]
                else:
                    text = text.rstrip()+chr(10)*2+block+chr(10)
            docs[parent] = chr(10).join(["---",dump_frontmatter(spec),"---","",text.lstrip()])
        return json.dumps(list(docs.values()))

    def export_ticket(key):
        spec = load_harness(ROOT).get(key.split("-T")[0])
        entry = next(item for item in spec.tickets if item["id"]==key)
        start, end = "<!-- "+key+" -->", "<!-- /"+key+" -->"
        body = spec.body.partition(start)[2].partition(end)[0].strip()
        return chr(10).join(["---",dump_frontmatter(dict(type="ticket",**entry)),"---","",body,""])

    def inspect_doc(source):
        meta, body, error = load_frontmatter(source)
        if error: raise ValueError(error)
        kind, key = meta.get("type"), meta.get("id","")
        if kind not in TYPE_DIRS or not ID_RE.fullmatch(key) or not key.startswith(TYPE_PREFIX[kind]):
            raise ValueError("Use matching type and id, e.g. spec and SPC-001.")
        if not isinstance(meta.get("title"), str) or not meta["title"].strip():
            raise ValueError("A title is required.")
        if kind != "doc" and meta.get("status") not in STATUSES:
            raise ValueError("Invalid status. Use " + ", ".join(STATUSES))
        seen = set()
        for item in meta.get("tickets") or []:
            if not isinstance(item,dict) or not isinstance(item.get("title"),str) or not isinstance(item.get("id"),str) or not item["id"].startswith(key+"-T") or item["id"] in seen or item.get("status") not in TICKET_STATUSES:
                raise ValueError("Each ticket needs a unique spec ticket ID, title and valid status.")
            seen.add(item["id"])
        return json.dumps(dict(id=key, path=".tenx/"+TYPE_DIRS[kind]+"/"+key+"-"+slugify(meta["title"])+".md"))

    def snapshot():
        spec = load_harness(ROOT).get("SPC-001")
        return json.dumps({"authored": spec.status, "derived": derived_status(spec), "tickets": spec.tickets})

    def run_command(args):
        stream = StringIO()
        with redirect_stdout(stream), redirect_stderr(stream):
            try:
                status = main(args.to_py() + ["--root", str(ROOT)])
            except SystemExit as error:
                status = error.code
        return json.dumps({"code": status, "output": stream.getvalue()})
  `.trim().replace(/^    /gm, ""));
  const root = "/quick-order/";
  const read = path => python.FS.readFile(root+path, {encoding:"utf8"});
  const write = (path, body) => python.FS.writeFile(root+path,encoder.encode(body));
  const records = () => Object.fromEntries(["specs","epics","conventions","docs","log"].flatMap(dir=>{
    const folder=".tenx/"+dir+"/";
    if(!python.FS.analyzePath(root+folder).exists) return [];
    return python.FS.readdir(root+folder).filter(f=>/\.md$|^activity.jsonl$/.test(f)).map(f=>[folder+f,read(folder+f)]);
  }));
  function restore(data) {
    for(const path in records()) if(!(path in data)) python.FS.unlink(root+path);
    for(const [path,body] of Object.entries(data)){
      if(!/^\.tenx\/(specs|epics|conventions|docs|log)\/[\w.-]+\.(md|jsonl)$/.test(path)) throw Error("Invalid record path.");
      python.FS.mkdirTree(root+path.slice(0,path.lastIndexOf("/")));
      write(path,body);
    }
  }
  const defaults=records();
  return {
    read, records, restore,
    merge(sources){
      python.globals.set("batch",sources);
      try{return JSON.parse(python.runPython("merge_tickets(batch.to_py())"))}
      finally{python.globals.delete("batch")}
    },
    ticket(key){
      python.globals.set("key",key);
      try{return python.runPython("export_ticket(key)")}
      finally{python.globals.delete("key")}
    },
    inspect(source){
      python.globals.set("source",source);
      try{return JSON.parse(python.runPython("inspect_doc(source)"))}
      finally{python.globals.delete("source")}
    },
    snapshot() {
      return JSON.parse(python.runPython("snapshot()"));
    },
    run(args) {
      python.globals.set("browser_args", args);
      try {
        return JSON.parse(python.runPython("run_command(browser_args)"));
      } finally {
        python.globals.delete("browser_args");
      }
    },
    reset() { restore(defaults); }
  };
};
