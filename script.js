// Simulated KPI data
const kpiData = {
  target: 1000000,
  achieved: 12453,
  students: 6532,
  professionals: 4821,
  workshops: 1100
};

function updateKPIs() {
  document.getElementById('target-pledges').innerText = kpiData.target.toLocaleString();
  document.getElementById('achieved-pledges').innerText = kpiData.achieved.toLocaleString();
  document.getElementById('student-count').innerText = kpiData.students.toLocaleString();
  document.getElementById('professional-count').innerText = kpiData.professionals.toLocaleString();
  document.getElementById('workshop-count').innerText = kpiData.workshops.toLocaleString();
  
  // Animate the counts
  animateValue('achieved-pledges', 0, kpiData.achieved, 2000);
  // Similar animations for other counts
}
function generateCertificate(formData) {
  const commitmentCount = formData.commitments.length;
  const hearts = '❤️'.repeat(Math.min(5, Math.ceil(commitmentCount / 2)));
  
  return `
    <div class="certificate">
      <div class="certificate-bg"></div>
      <div class="certificate-content">
        <h2>Certificate of Climate Commitment</h2>
        <p>This certifies that</p>
        <h3>${formData.name}</h3>
        <p>is <strong>Cool Enough to Care!</strong></p>
        <div class="hearts-rating">${hearts}</div>
        <p>For pledging to ${commitmentCount} climate actions on ${new Date().toLocaleDateString()}</p>
        <button class="share-btn">Share Your Commitment</button>
      </div>
    </div>
  `;
}
function updatePledgeWall(pledges) {
  const wall = document.getElementById('pledge-wall');
  wall.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Pledge ID</th>
          <th>Name</th>
          <th>Date</th>
          <th>State</th>
          <th>Profile</th>
          <th>❤️ Love for Planet</th>
        </tr>
      </thead>
      <tbody>
        ${pledges.map(pledge => `
          <tr>
            <td>${pledge.id}</td>
            <td>${pledge.name}</td>
            <td>${pledge.date}</td>
            <td>${pledge.state}</td>
            <td>${pledge.profile}</td>
            <td>${'⭐'.repeat(pledge.rating)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}
// Simulate backend storage
class PledgeService {
  constructor() {
    this.pledges = JSON.parse(localStorage.getItem('pledges')) || [];
    this.nextId = this.pledges.length > 0 
      ? Math.max(...this.pledges.map(p => p.id)) + 1 
      : 1;
  }
  
  addPledge(pledge) {
    pledge.id = this.nextId++;
    pledge.date = new Date().toISOString().split('T')[0];
    this.pledges.unshift(pledge); // Add to beginning for recent first
    localStorage.setItem('pledges', JSON.stringify(this.pledges));
    return pledge;
  }
  
  getPledges() {
    return this.pledges;
  }
}
function scrollToForm() {
  document.getElementById('pledge-form').scrollIntoView({
    behavior: 'smooth'
  });
}
function showConfetti() {
  // Using canvas-confetti library
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 }
  });
}
function shareCertificate() {
  if (navigator.share) {
    navigator.share({
      title: 'My Climate Pledge',
      text: 'I just pledged to take climate action!',
      url: window.location.href
    });
  } else {
    // Fallback for browsers without Web Share API
    alert('Share this URL: ' + window.location.href);
  }
}
