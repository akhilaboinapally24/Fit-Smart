const api = async (url, options={}) => {
  const response = await fetch(`/api${url}`, { headers: { "Content-Type":"application/json" }, ...options });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
};
const formData = form => Object.fromEntries(new FormData(form).entries());
async function loadActivity(){
  try {
    const [bookings, workouts] = await Promise.all([api("/bookings"), api("/workouts")]);
    document.querySelector("#bookings").innerHTML = bookings.length ? bookings.map(b=>`<li><b>${escapeHtml(b.memberName)}</b> · ${escapeHtml(b.date)} · ${escapeHtml(b.timeSlot)}</li>`).join("") : "<li>No bookings yet.</li>";
    document.querySelector("#workouts").innerHTML = workouts.length ? workouts.map(w=>`<li><b>${escapeHtml(w.exercise)}</b> · ${escapeHtml(w.memberName)} · ${w.durationMinutes} min</li>`).join("") : "<li>No workouts logged yet.</li>";
  } catch(e) { console.error(e); }
}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.querySelector("#bookingForm").addEventListener("submit", async e=>{
  e.preventDefault(); const msg=document.querySelector("#bookingMessage");
  try { await api("/bookings",{method:"POST",body:JSON.stringify(formData(e.target))}); msg.textContent="Your slot has been reserved."; e.target.reset(); loadActivity(); }
  catch(err){msg.textContent=err.message;}
});
document.querySelector("#workoutForm").addEventListener("submit", async e=>{
  e.preventDefault(); const msg=document.querySelector("#workoutMessage"); const data=formData(e.target);
  data.durationMinutes=Number(data.durationMinutes); data.calories=Number(data.calories||0);
  try { await api("/workouts",{method:"POST",body:JSON.stringify(data)}); msg.textContent="Workout saved successfully."; e.target.reset(); loadActivity(); }
  catch(err){msg.textContent=err.message;}
});
document.querySelector("#refresh").addEventListener("click",loadActivity);
api("/trainers").then(items=>document.querySelector("#trainers").innerHTML=items.map(t=>`<div class="trainer"><strong>${escapeHtml(t.name)}</strong><div>${escapeHtml(t.specialty)}</div><small>Available: ${escapeHtml(t.availability)}</small></div>`).join("")).catch(()=>document.querySelector("#trainers").textContent="Could not load trainers.");
loadActivity();
