const $ = (selector) => document.querySelector(selector);
const terminalOutput = $("#terminal-output");
const commandInput = $("#command");
const specId = "SPC-001";
const ticketStatuses = ["todo", "in_progress", "in_review", "done", "blocked"];
const specStatuses = ["draft", "in_progress", "in_review", "complete", "blocked"];
const files = { epic: "EPC-001", spec: specId, convention: "CON-001" };
let terminal;
let history = [];
let historyIndex = 0;

window.renderPlainOrder($("#plain-order"));


function append(tag, content, className = "", parent = terminalOutput) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = content;
  parent.append(element);
  return element;
}

function heading(command) {
  terminalOutput.replaceChildren();
  const line = append("p", "", "command-line");
  append("span", "❯", "", line);
  line.append(document.createTextNode(command));
  terminalOutput.scrollTop = 0;
  $("#context").setAttribute("aria-pressed", String(command.startsWith("tenx context")));
  $("#validate").setAttribute("aria-pressed", String(command === "tenx validate"));
  document.querySelectorAll("[data-file]").forEach(button => {
    button.setAttribute("aria-pressed", String(command === "tenx show " + files[button.dataset.file]));
  });
}

function showContext() {
  heading("tenx context --mode agent");
  const packet = JSON.parse(terminal.run(["context", "--mode", "agent", "--json"]).output);
  $("#version").textContent = "v" + packet.cli_version;
  append("p", "Context packet loaded", "success-message");
  append("p", [
    [packet.counts.epics, "epic"], [packet.counts.specs, "spec"], [packet.counts.conventions, "convention"],
  ].map(([count, noun]) => countLabel(count, noun)).join(" · "), "muted");
  append("p", "PROJECT RECORD", "term-section");
  for (const artifact of [...packet.epics, ...packet.specs, ...packet.conventions]) {
    const row = append("p", "");
    append("span", artifact.id + "  ", "muted", row);
    row.append(document.createTextNode(artifact.title));
  }
  const spec = packet.specs.find(s=>s.id===specId);
  append("p", `${spec.tickets_done}/${spec.tickets_total} tickets done · Derived: ${label(spec.derived_status)}`, "muted");
}

function showValidation(prefix = "") {
  const result = JSON.parse(terminal.run(["validate", "--json"]).output);
  if (!prefix) heading("tenx validate");
  else append("p", "❯ tenx validate", "command-line");
  const findings = [...result.errors, ...result.warnings, ...result.info];
  append("p", countLabel(result.errors.length, "error") + " · " + countLabel(result.warnings.length, "warning"),
    result.errors.length || result.warnings.length ? "error-message" : "success-message");
  if (!findings.length) append("p", "No errors, warnings, or drift.", "success-message");
  for (const finding of findings) {
    const block = append("div", "", "finding");
    append("p", finding.severity.toUpperCase() + "  /  " + finding.rule, "finding-title", block);
    append("p", finding.message, "", block);
  }
  terminalOutput.scrollTop = 0;
}

function countLabel(count, noun) {
  return count + " " + noun + (count === 1 ? "" : "s");
}

function label(status) {
  if (!status) return "—";
  return status[0].toUpperCase() + status.slice(1).replaceAll("_", " ");
}

function updateRecord() {
  refreshFiles();
  const state = terminal.snapshot();
  $("#authored").textContent = label(state.authored);
  $("#derived").textContent = label(state.derived);
  const mismatch = state.authored !== state.derived;
  const drift = $("#drift-state");
  drift.textContent = mismatch ? "Drift" : "Aligned";
  drift.classList.toggle("clean", !mismatch);
  $("#align").disabled = !mismatch;
  const tickets = $("#tickets");
  tickets.replaceChildren();
  for (const entry of state.tickets) {
    const row = append("div", "", "ticket", tickets);
    const ticketButton=append("button",entry.id,"ticket-id",row);
    ticketButton.onclick=()=>editTicket(entry.id);
    const title = entry.title.replace(/^(?:\[FR-\d+\]\s*)+/, "");
    append("span", title, "", row);
    const select = append("select", "", "", row);
    select.setAttribute("aria-label", title + " status");
    for (const status of ticketStatuses) select.add(new Option(label(status), status));
    select.value = entry.status;
    select.addEventListener("change", () => {
      execute(["ticket", specId, entry.id, select.value]);
      const updated = [...tickets.querySelectorAll("select")].find(item => item.getAttribute("aria-label") === select.getAttribute("aria-label"));
      updated?.focus({ preventScroll: true });
    });
  }
}

function execute(args, validateAfter = false) {
  const command = "tenx " + args.join(" ");
  heading(command);
  const result = terminal.run(args);
  append("pre", result.output.trim(), result.code ? "error-message" : "");
  if (args[0] === "set" || args[0] === "ticket") updateRecord();
  if (validateAfter && !result.code) showValidation(command);
}

$("#context").addEventListener("click", showContext);
$("#validate").addEventListener("click", () => showValidation());
$("#restart").addEventListener("click", () => {
  terminal.reset();
  patched = true;
  specSource=undefined;
  history = [];
  historyIndex = 0;
  commandInput.value = "";
  window.renderPlainOrder($("#plain-order"));
  
  updateRecord();
  showContext();
});
$("#align").addEventListener("click", () => {
  execute(["set", specId, "status", terminal.snapshot().derived], true);
});
document.querySelectorAll("[data-file]").forEach(button => {
  button.addEventListener("click", () => execute(["show", files[button.dataset.file]]));
});

$("#command-form").addEventListener("submit", event => {
  event.preventDefault();
  const text = commandInput.value.trim();
  if (!text) return;
  const [, ...args] = text.split(/\s+/);
  const [verb, id, field, value] = args;
  const valid =
    (verb === "show" && args.length === 2 && artifacts().some(a=>a.id===id)) ||
    (verb === "set" && args.length === 4 && id === specId && field === "status" && specStatuses.includes(value)) ||
    (verb === "ticket" && args.length === 4 && id === specId && terminal.snapshot().tickets.some(t => t.id === field) && ticketStatuses.includes(value)) ||
    (verb === "context" && args.join(" ") === "context --mode operator") ||
    (["next", "history"].includes(verb) && args.length === 1);
  commandInput.value = "";
  history.push(text);
  historyIndex = history.length;
  if (text === "tenx context" || text === "tenx context --mode agent") showContext();
  else if (text === "tenx context --mode agent --json") execute(args);
  else if (text === "tenx validate") showValidation();
  else if (text.startsWith("tenx ") && valid) execute(args);
  else {
    heading(text);
    append("pre", [
      "tenx context --mode agent",
      "tenx context --mode operator",
      "tenx validate",
      "tenx show SPC-001",
      "tenx set SPC-001 status in_review",
      "tenx ticket SPC-001 SPC-001-T2 done",
      "tenx next",
      "tenx history",
    ].join("\n"));
  }
});
commandInput.addEventListener("keydown", event => {
  if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  historyIndex = Math.min(history.length, Math.max(0, historyIndex + (event.key === "ArrowUp" ? -1 : 1)));
  commandInput.value = history[historyIndex] ?? "";
});

loadTerminal().then(instance => {
  terminal = instance;
  try {
    const saved=JSON.parse(localStorage.getItem(storageKey));
    if(saved){terminal.restore(saved.records); patched=saved.patched; getPacket();}
  } catch { terminal.reset(); }
  updateRecord();
  showContext();
  $(".runtime").classList.add("ready");

  document.querySelectorAll("button[disabled]:not(#align), #command").forEach(control => { control.disabled = false; });
}).catch(error => {
  $(".runtime").classList.add("failed");
  $("#runtime-text").textContent = "Session failed";
  terminalOutput.replaceChildren();
  append("pre", error.message, "error-message");
  console.error(error);
});

const storageKey = "quick-order.workspace.v2:"+location.pathname;
let patched=true, packet, specSource;
const modal=$("#modal"), body=$("#modal-body"), actions=$("#modal-actions");
const artifacts=()=>[...packet.epics,...packet.specs,...packet.conventions,...packet.docs];
function getPacket(){
  packet=JSON.parse(terminal.run(["context","--mode","agent","--json"]).output);
  packet.files=Object.fromEntries(artifacts().map(a=>[a.path,terminal.read(a.path)]));
  packet.files["context.js"]="window.renderContextOrder = "+(patched?renderContextOrder:renderBefore).toString()+";\n";
  return packet;
}
function persist(){
  try{
    localStorage.setItem(storageKey,JSON.stringify({records:terminal.records(),patched}));
    $("#runtime-text").textContent="Saved locally";
  }catch{$("#runtime-text").textContent="Session only"}
}
function refreshFiles(){
  getPacket();
  const list=$(".files");
  list.replaceChildren();
  for(const a of artifacts()){
    const btn=append("button","","",list);
    append("span",a.id,"",btn);
    append("b",a.title,"",btn);
    append("i","✎","",btn);
    btn.onclick=()=>editor(a);
  }
  const next=packet.files[packet.specs.find(a=>a.id===specId).path];
  if(next!==specSource){
    specSource=next;
    preview();
  }
  persist();
}
function preview(){
  (patched?renderContextOrder:renderBefore)($("#context-order"),specSource);
  $("#run-state").textContent=patched?"Live quote · Units and cost before adding stock":"Original code · Quote unavailable";
  $("#run-state").className="";
}
function panel(title){
  $("#modal-title").textContent=title;
  body.replaceChildren(); actions.replaceChildren();
  $("#notice").textContent="";
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
$("#close").onclick=()=>modal.close();
function action(title,handler,primary=false,parent=actions){
  const button=append("button",title,"button"+(primary?" primary":""),parent);
  button.onclick=handler;
  return button;
}
function download(name,data){
  const link=document.createElement("a");
  link.download=name; link.href=URL.createObjectURL(new Blob([data],{type:"text/plain;charset=utf-8"}));
  link.click(); setTimeout(()=>URL.revokeObjectURL(link.href),3000);
}
function packetView(data,original=false){
  panel(original?"Codex input · Saved packet":"Agent context · Full packet");
  const raw=JSON.stringify(data,null,2);
  append("p","tenx context --mode agent --json   +   "+Object.keys(data.files).length+" source files","hint",body);
  const pre=append("pre",raw,"source",body);
  action("Copy packet",async()=>{
    try{await navigator.clipboard.writeText(raw);$("#notice").textContent="Copied to clipboard"}
    catch{window.getSelection().selectAllChildren(pre);$("#notice").textContent=document.execCommand("copy")?"Copied to clipboard":"Text selected. Use Copy."}
  });
  action("Export JSON",()=>download(original?"session.json":"quick-order.json",raw),true);
}
$("#packet").onclick=()=>packetView(getPacket());
function problem(e){
  $("#notice").textContent=e.message.split("\n").filter(Boolean).at(-1);
}
function commit(entries,expected){
  const previous=terminal.records(), pending=[];
  try{
    const seen=new Set();
    for(const source of entries){
      const doc=terminal.inspect(source);
      if(expected && doc.id!==expected)throw Error("Keep the record ID or import a new file.");
      if(seen.has(doc.id)) throw Error("Duplicate ID "+doc.id);
      seen.add(doc.id);
      const path=artifacts().find(a=>a.id===doc.id)?.path || doc.path;
      doc.source=source;
      doc.path=path;
      pending.push(doc);
    }
    const updated=terminal.records();
    pending.forEach(d=>updated[d.path]=d.source);
    terminal.restore(updated);
    getPacket();
    for(const d of pending)if(!artifacts().some(a=>a.id===d.id))throw Error("Could not load "+d.id);
    updateRecord();
    showValidation();
    modal.close();
  }catch(e){
    terminal.restore(previous);getPacket();problem(e);
  }
}
function editTicket(key){
  panel("Edit ticket · "+key);
  append("p","SPC-001 / tickets","hint",body);
  const field=append("textarea","","source",body);
  field.value=terminal.ticket(key);
  field.setAttribute("aria-label","Ticket Markdown");
  field.spellcheck=false;
  action("Export .md",()=>download(key+".md",field.value));
  action("Save ticket",()=>{
    try{
      if(!field.value.split("\n").some(l=>l.trim()==="id: "+key || l.trim()==='id: "' +key+ '"')) throw Error("Keep the ticket ID.");
      commit(terminal.merge([field.value]),specId);
    }catch(error){problem(error)}
  },true);
}
function editor(a){
  panel("Edit Markdown · "+a.id);
  append("p",a.path,"hint",body);
  const field=append("textarea","","source",body);
  field.value=terminal.read(a.path);
  field.setAttribute("aria-label","Markdown");
  field.spellcheck=false;
  action("Export .md",()=>download(a.path.split("/").pop(),field.value));
  action("Save changes",()=>commit([field.value],a.id),true);
  field.focus();

}
$("#edit").onclick=()=>editor(packet.specs.find(a=>a.id===specId));
$("#import").onclick=()=>$("#upload").click();
$("#upload").onchange=async e=>{
  const selected=[...e.target.files];
  e.target.value="";
  if(!selected.length)return;
  panel("Import Markdown");
  try{
    const sources=terminal.merge(await Promise.all(selected.map(f=>f.text())));
    append("p","Review changes to the project. Individual tickets merge into their parent spec.","hint",body);
    for(const source of sources){
      const doc=terminal.inspect(source);
      append("p",(artifacts().some(a=>a.id===doc.id)?"Replace ":"Add ")+doc.id,"term-section",body);
      append("pre",source,"source import-preview",body);
    }
    action("Import records",()=>commit(sources),true);
  }catch(e){append("p","Use tenx Markdown with id, type, title and status in frontmatter. Export a record for a template.","hint",body);problem(e)}
};
function checks(renderer){
  const el=document.createElement("div");
  renderer(el,specSource);
  const sku=el.querySelector("[name=sku]"), qty=el.querySelector("[name=quantity]");
  const quote=()=>el.querySelector(".quote")?.textContent || "No quote";
  const cart=()=>el.querySelector(".order-feedback").textContent;
  function input(code,n){
    sku.value=code;qty.value=n;sku.dispatchEvent(new Event("input",{bubbles:true}));
  }
  const add=()=>el.querySelector("form").dispatchEvent(new Event("submit",{cancelable:true}));
  input(" cl-104 ",2);
  const results=[["Preview 2 cases",quote(),"24 units · $96.00"]];
  input("CL-104",1);add();
  results.push(["Reject 1 case",cart(),"Minimum order is 2 cases."]);
  input("cl-104",2);add();add();
  results.push(["Merge two lines",el.querySelector(".order-line")?.textContent.replace("$"," · $")||cart(),"Canvas tote · 4 cases · 48 units · $192.00"]);
  input("UNKNOWN",2);add();
  results.push(["Reject unknown SKU",el.querySelector(".order-error")?.textContent||cart(),"Enter a valid catalog SKU."]);
  return results;
}
function verify(){
  const rows=checks(patched?renderContextOrder:renderBefore);
  const passed=rows.filter(([,a,b])=>a===b).length;
  const summary=passed+"/"+rows.length+" checks passed · "+(patched?"Codex patch":"Original code");
  $("#run-state").textContent=summary;
  $("#run-state").className=passed===rows.length?"pass":"fail";
  heading("test context.js · SPC-001-T2");
  for(const [name,actual,expected] of rows){
    const ok=actual===expected;
    append("p",(ok?"✓ ":"× ")+name+"  "+actual,ok?"success-message":"error-message");
    if(!ok)append("p","  Expected "+expected,"muted");
  }
  append("p",summary,"term-section");
  return rows;
}
$("#verify").onclick=()=>{
  verify();
  $(".terminal").scrollIntoView({behavior:"smooth",block:"center"});
};
$("#session").onclick=()=>{
  panel("Codex session · SPC-001-T2");
  append("p","EPC-001   /   SPC-001   /   CON-001","hint",body);
  append("h3","Show units and cost before adding stock","",body);
  append("p","The original form calculated totals after submission. The patch reads the spec’s catalog and updates the quote as the buyer types.","",body);
  const links=append("div","","actions",body);
  action("Input packet",()=>packetView(sessionBrief,true),false,links);
  action("Download patch",()=>download("quote.diff",change),false,links);
  action("Export context.js",()=>download("context.js",getPacket().files["context.js"]),false,links);
  append("p","Live checks · Current spec against the original acceptance criteria","hint",body);
  const before=checks(renderBefore),after=checks(renderContextOrder);
  for(let i=0;i<after.length;i++){
    const row=append("div","","check",body);
    append("span",after[i][0],"",row);
    for(const [prefix,list] of [["Before",before],["After",after]]){
      const [,a,b]=list[i];
      append("span",prefix+(a===b?" ✓":" ×"),a===b?"pass":"fail",row);
    }
  }
  const diff=append("pre","","source diff",body);
  for(const line of change.split("\n"))append("div",line,line.startsWith("+")?"plus":line.startsWith("-")?"minus":"",diff);
  action(patched?"Revert patch":"Apply patch",()=>{
    patched=!patched;
    preview();persist();verify();modal.close();
    $(".comparison").scrollIntoView({block:"end",behavior:"smooth"});
  },true);
};
