// Minimal client-side mock logic for the demo
document.addEventListener('DOMContentLoaded',function(){
  const form = document.getElementById('register-form');
  const regRes = document.getElementById('register-result');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get('name');
    const cls = fd.get('class') || 'N/A';
    regRes.textContent = `Registered ${name} (Class: ${cls}) — mock saved locally.`;
    form.reset();
  });

  const attBtn = document.getElementById('mark-attendance');
  const attRes = document.getElementById('attendance-result');
  attBtn.addEventListener('click', function(){
    const now = new Date().toLocaleString();
    attRes.textContent = `Attendance recorded for today (${now}) — mock.`;
  });
});
