const API="/api/v1/employees";const form=document.getElementById("employeeForm");const tbody=document.getElementById("tbody");const msg=document.getElementById("message");
function message(text,type="info"){msg.textContent=text;msg.className="alert alert-"+type;}
function hideMessage(){msg.className="alert d-none";}
async function request(url,options={}){const res=await fetch(url,options);if(res.status===204)return null;const data=await res.json().catch(()=>null);if(!res.ok)throw new Error(data?.error||Object.values(data||{}).join(" ")||"Request failed");return data;}
function render(rows){tbody.innerHTML="";const total=document.getElementById("totalStat"),avg=document.getElementById("salaryStat"),male=document.getElementById("maleStat"),female=document.getElementById("femaleStat");if(total)total.textContent=rows.length;if(avg)avg.textContent=rows.length?"₹"+(rows.reduce((s,e)=>s+Number(e.bsalary||0),0)/rows.length).toLocaleString("en-IN",{maximumFractionDigits:0}):"₹0";if(male)male.textContent=rows.filter(e=>String(e.gender).toLowerCase()==="male").length;if(female)female.textContent=rows.filter(e=>String(e.gender).toLowerCase()==="female").length;rows.forEach(e=>{const tr=document.createElement("tr");const initials=escapeHtml(String(e.empName).split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase());tr.innerHTML=`<td><span class="employee-avatar">${initials}</span><span class="employee-name">${escapeHtml(e.empName)}</span></td><td>#${e.empno}</td><td>${e.doj}</td><td>${escapeHtml(e.gender)}</td><td>₹${Number(e.bsalary).toLocaleString("en-IN",{minimumFractionDigits:2})}</td><td><button class="btn btn-outline-primary action-btn" onclick="editEmployee(${e.empno})">Edit</button><button class="btn btn-outline-danger action-btn" onclick="deleteEmployee(${e.empno})">Delete</button></td>`;tbody.appendChild(tr);});}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function loadAll(){hideMessage();try{render(await request(API));}catch(e){message(e.message,"danger");}}
async function editEmployee(id){try{const e=await request(`${API}/${id}`);document.getElementById("empno").value=e.empno;document.getElementById("empName").value=e.empName;document.getElementById("doj").value=e.doj;document.getElementById("gender").value=e.gender;document.getElementById("bsalary").value=e.bsalary;window.scrollTo({top:0,behavior:"smooth"});}catch(e){message(e.message,"danger");}}
async function deleteEmployee(id){if(!confirm("Delete this employee?"))return;try{await request(`${API}/${id}`,{method:"DELETE"});message("Employee deleted","success");loadAll();}catch(e){message(e.message,"danger");}}
form.addEventListener("submit",async ev=>{ev.preventDefault();hideMessage();const id=document.getElementById("empno").value;const dto={empName:document.getElementById("empName").value.trim(),doj:document.getElementById("doj").value,gender:document.getElementById("gender").value,bsalary:Number(document.getElementById("bsalary").value)};try{await request(id?`${API}/${id}`:API,{method:id?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(dto)});message(id?"Employee updated":"Employee added","success");form.reset();document.getElementById("empno").value="";loadAll();}catch(e){message(e.message,"danger");}});
document.getElementById("resetBtn").addEventListener("click",()=>{form.reset();document.getElementById("empno").value="";hideMessage();});
document.getElementById("allBtn").addEventListener("click",loadAll);
document.getElementById("prefixBtn").addEventListener("click",async()=>{const letter=document.getElementById("prefix").value.trim();if(!letter)return message("Enter a starting letter","warning");try{render(await request(`${API}/reports/prefix?${new URLSearchParams({letter})}`));}catch(e){message(e.message,"danger");}});
document.getElementById("experienceBtn").addEventListener("click",async()=>{const years=document.getElementById("years").value;if(years==="")return message("Enter years of experience","warning");try{render(await request(`${API}/reports/experience?${new URLSearchParams({years})}`));}catch(e){message(e.message,"danger");}});
document.getElementById("salaryBtn").addEventListener("click",async()=>{const minSalary=document.getElementById("minSalary").value;if(minSalary==="")return message("Enter minimum salary","warning");try{render(await request(`${API}/reports/salary?${new URLSearchParams({minSalary})}`));}catch(e){message(e.message,"danger");}});
loadAll();
document.getElementById("topAddBtn")?.addEventListener("click",()=>document.getElementById("employeeEditor").scrollIntoView({behavior:"smooth"}));

// Client-side validation mirrors the server-side rules.
const dojInput = document.getElementById("doj");
if (dojInput) dojInput.max = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

document.getElementById("empName").addEventListener("input", function () {
  this.setCustomValidity(/^[A-Za-z ]+$/.test(this.value) ? "" : "Name must contain letters and spaces only.");
});
document.getElementById("doj").addEventListener("change", function () {
  this.setCustomValidity(this.value && this.value > new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
    ? "Joining date cannot be in the future." : "");
});
document.getElementById("logoutBtn")?.addEventListener("click", () => {
  window.location.href = "/logout";
});
