const assetListLink = document.getElementById('assetListLink');


// Sidebar collapse
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggleBtn'); // ya jo bhi ID hai
  const sidebar = document.querySelector('.sidebar');

  toggleBtn.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      sidebar.classList.toggle('active');
    } else {
      sidebar.classList.toggle('collapsed');
      document.querySelector('.main').classList.toggle('collapsed');
    }
  });

  // Submenu toggle logic
  document.querySelectorAll('.submenu-toggle').forEach(toggle => {
    toggle.addEventListener('click', function (e) {
      e.preventDefault(); // prevent link behavior
      const parent = this.closest('.has-submenu');
      parent.classList.toggle('open');
    });
  });
});

// dashboard
document.addEventListener("DOMContentLoaded", function () {
  const dashboardBtn = document.querySelector('a:has(i.fa-tachometer-alt)');
  const mainContent = document.getElementById('main-content');

  dashboardBtn.addEventListener('click', function (e) {
    e.preventDefault();

    mainContent.innerHTML = `
      <div class="asset-cards">
      
        <div class="asset-card green">
          <div class="top">
            <i class="fas fa-user icon"></i>
            <span class="count">12</span>
          </div>
          <div class="label">Deployed Assets</div>
          <div class="subcount">07</div>
        </div>

        <div class="asset-card red">
          <div class="top">
            <i class="fas fa-user icon"></i>
            <span class="count">03</span>
          </div>
          <div class="label">Failed Assets</div>
          <div class="subcount">00</div>
        </div>

        <div class="asset-card yellow">
          <div class="top">
            <i class="fas fa-user icon"></i>
            <span class="count">02</span>
          </div>
          <div class="label">Assets Maintenance</div>
          <div class="subcount">02</div>
        </div>

        <div class="asset-card blue">
          <div class="top">
            <i class="fas fa-user icon"></i>
            <span class="count">08</span>
          </div>
          <div class="label">Assets in Warranty</div>
          <div class="subcount">07</div>
        </div>

        <div class="asset-card darkblue">
          <div class="top">
            <i class="fas fa-user icon"></i>
            <span class="count">01</span>
          </div>
          <div class="label">Assets Replaced Quarter</div>
          <div class="subcount">01</div>
        </div>
        

        <div class="asset-card gray">
          <div class="top">
            <i class="fas fa-user icon"></i>
            <span class="count">04</span>
          </div>
          <div class="label">Assets Pending Disposal</div>
          <div class="subcount">01</div>
        </div>

        <div class="asset-card total">
        <div class="top">
          <i class="fas fa-database icon"></i>
          <span class="count" id="totalAssetsCount">0</span>
        </div>
        <div class="label">Total Assets</div>
        <div class="subcount">--</div>
      </div>

      </div>
    `;

    // Fetch and update total assets count
    fetch('http://127.0.0.1:5000/get-assets')
    .then(response => response.json())
    .then(assets => {
      const totalAssets = assets.length;
      const totalAssetsCountElem = document.getElementById("totalAssetsCount");
      if (totalAssetsCountElem) {
        totalAssetsCountElem.textContent = totalAssets;
      }
    })
    .catch(error => console.error('Error fetching total assets:', error));     
    });
});


/* asset list data fetch */
document.getElementById("assetListBtn").addEventListener("click", () => {
  fetch("/asset-list")
    .then(response => response.text())
    .then(html => {
      document.getElementById("main-content").innerHTML = html;
    });
});

/* assets list data sql */
// Fetch assets data from the Flask backend
async function fetchData() {
  try {
    const res = await fetch("http://localhost:5000/get-assets");
   /* const res = await fetch("http://localhost:5000/get-assets-with-category") */; 
    if (!res.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await res.json();

    if (data && data.length > 0) {
      const tbody = document.getElementById("table-body");
      if (!tbody) {
        /* console.error("Element with id 'table-body' not found!"); */
        return;
      }

      tbody.innerHTML = "";

      data.forEach(row => {
        const tr = document.createElement("tr");
         console.log(tr)
        tr.innerHTML = `
          <td>${row.hostname}</td>
          <td>${row.username}</td>
          <td>${row.ip}</td>
          <td>${row.port}</td>
          <td>${row.os}</td>
          <td>${row.category}</td> 
        `;
        tbody.appendChild(tr);
      });
    } else {
      alert("No data available.");
    }
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

 // Event listener to load the assets table when the button is clicked
document.getElementById("assetListBtn").addEventListener("click", () => {
  /*  console.log("Button clicked"); */
    const mainContent = document.getElementById("main-content");
    mainContent.innerHTML = `
        <h2 class="tet">Assets Table</h2>
        <table>
        <thead>
          <tr>
            <th>Hostname</th>
            <th>Username</th>
            <th>IP Address</th>
            <th>Port</th>
            <th>OS</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody id="table-body">
          <!-- rows inserted here -->
        </tbody>
      </table>
    `;
    
    fetchData(); // Fetch and display data when the button is clicked
});

// Run only when DOM is loaded
window.addEventListener('DOMContentLoaded', fetchData);

/* Equipment */
document.addEventListener("DOMContentLoaded", () => {
    const equipmentBtn = document.getElementById("equipmentBtn");

    if (equipmentBtn) {
        equipmentBtn.addEventListener("click", (e) => {
            e.preventDefault();

            // Get the content area where the Equipment section will be loaded
            const mainContent = document.getElementById("main-content");

            // Fetch Equipment HTML from the server
            fetch("/equipment")
                .then(response => response.text())
                .then(html => {
                    mainContent.innerHTML = html;
                })
                .catch(error => {
                    console.error("Error loading equipment content:", error);
                });
        });
    }
});

   /* real estate */
 document.addEventListener("DOMContentLoaded", () => {
    const realEstateBtn = document.getElementById("realEstateBtn");

    if (realEstateBtn) {
        realEstateBtn.addEventListener("click", (e) => {
            e.preventDefault();

            // Get the content area where the Real Estate section will be loaded
            const mainContent = document.getElementById("main-content");

            // Fetch real estate HTML from the server
            fetch("/real-estate")
                .then(response => response.text())
                .then(html => {
                    mainContent.innerHTML = html;
                })
                .catch(error => {
                    console.error("Error loading Real Estate content:", error);
                });
        });
    }
});

/* digital Assets */
document.addEventListener("DOMContentLoaded", () => {
    const digitalAssetsBtn = document.getElementById("digitalAssetsBtn");

    if (digitalAssetsBtn) {
        digitalAssetsBtn.addEventListener("click", (e) => {
            e.preventDefault();

            // Get the content area where the digital Assets section will be loaded
            const mainContent = document.getElementById("main-content");

            // Fetch digital Assets HTML from the server
            fetch("/digital-assets")
                .then(response => response.text())
                .then(html => {
                    mainContent.innerHTML = html;
                })
                .catch(error => {
                    console.error("Error loading Digital Assets content:", error);
                });
        });
    }
});

/* Vehicles */
document.addEventListener("DOMContentLoaded", () => {
    const vehiclesBtn = document.getElementById("vehiclesBtn");

    if (vehiclesBtn) {
        vehiclesBtn.addEventListener("click", (e) => {
            e.preventDefault();

            // Get the content area where the Vehicles section will be loaded
            const mainContent = document.getElementById("main-content");

            // Fetch Vehicles HTML from the server
            fetch("/vehicles")
                .then(response => response.text())
                .then(html => {
                    mainContent.innerHTML = html;
                })
                .catch(error => {
                    console.error("Error loading vehicles content:", error);
                });
        });
    }
});








 







