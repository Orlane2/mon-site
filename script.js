let totalCommande = 0;
const totalAffiche = document.getElementById("total");
const panier = document.getElementById("panier");
const panierData = {};

const boutonsAjouter = document.querySelectorAll(".ajouter-btn");

boutonsAjouter.forEach((btn) => {
  btn.addEventListener("click", () => {
    const platElement = btn.closest('.plat'); // Ici, c’est corrigé
    if (!platElement) return; // Sécurité au cas où

    const nom = platElement.dataset.nom;
    const prix = parseFloat(platElement.dataset.prix);

    if (isNaN(prix)) {
      alert("Prix invalide pour le plat " + nom);
      return;
    }

    // Si le plat est déjà dans le panier
    if (panierData[nom]) {
      panierData[nom].quantite += 1;
      panierData[nom].li.textContent = `${nom} x${panierData[nom].quantite} - ${(prix * panierData[nom].quantite).toFixed(2)}€`;
    } else {
      const li = document.createElement("li");
      li.textContent = `${nom} x1 - ${prix.toFixed(2)}€`;
      panier.appendChild(li);

      panierData[nom] = {
        quantite: 1,
        prixUnitaire: prix,
        li: li
      };

      li.addEventListener("click", () => {
        const confirmation = confirm(`Retirer "${nom}" de la commande ?`);
        if (confirmation) {
          totalCommande -= panierData[nom].quantite * prix;
          totalAffiche.textContent = `Total : ${totalCommande.toFixed(2)}€`;
          panier.removeChild(li);
          delete panierData[nom];
        }
      });
    }

    totalCommande += prix;
    totalAffiche.textContent = `Total : ${totalCommande.toFixed(2)}€`;
  });
});

  /----/
    document.querySelectorAll('.zoomable').forEach(img => {
      img.addEventListener('click', function () {
        const zoomed = document.getElementById('zoomedImage');
        zoomed.src = this.src;
        new bootstrap.Modal(document.getElementById('imageModal')).show();
      });
    });
    /*section avis */
    let note = 0;

// Gestion du clic sur les étoiles
document.querySelectorAll('.etoile').forEach(etoile => {
  etoile.addEventListener('click', function () {
    note = parseInt(this.dataset.note);
    document.getElementById('note-client').value = note;

    document.querySelectorAll('.etoile').forEach(e => {
      e.classList.toggle('active', parseInt(e.dataset.note) <= note);
    });
  });
});

// Chargement des avis au démarrage
window.addEventListener('DOMContentLoaded', () => {
  chargerAvis();
});

// Soumission du formulaire
document.getElementById('avis-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const nom = document.getElementById('nom-client').value.trim();
  const message = document.getElementById('message-client').value.trim();
  const note = parseInt(document.getElementById('note-client').value);

  if (nom && message && note > 0) {
    ajouterAvis(nom, message, note);

    const avisExistants = JSON.parse(localStorage.getItem('avis')) || [];
    avisExistants.push({ nom, message, note });
    localStorage.setItem('avis', JSON.stringify(avisExistants));

    this.reset();
    document.querySelectorAll('.etoile').forEach(e => e.classList.remove('active'));
    document.getElementById('note-client').value = 0;
  }
});

// Réinitialisation des avis
document.getElementById('reset-avis').addEventListener('click', () => {
  localStorage.removeItem('avis');
  document.getElementById('avis-list').innerHTML = '';
  chargerAvis(); // recharge les avis fictifs
});

// Fonction pour ajouter un avis dans le DOM
function ajouterAvis(nom, message, note) {
  const avisList = document.getElementById('avis-list');
  const newAvis = document.createElement('div');
  newAvis.className = 'card mb-3';
  newAvis.innerHTML = `
    <div class="card-body">
      <h5 class="card-title">${nom}</h5>
      <div class="mb-2">${'&#9733;'.repeat(note)}${'&#9734;'.repeat(5 - note)}</div>
      <p class="card-text">${message}</p>
    </div>
  `;
  avisList.appendChild(newAvis);
}

// Fonction pour charger les avis
function chargerAvis() {
  let avisList = JSON.parse(localStorage.getItem('avis'));

  if (!avisList || avisList.length === 0) {
    avisList = [
      { nom: "Claire", message: "Un vrai régal ! Le service est top.", note: 5 },
      { nom: "Mamadou", message: "Très bon rapport qualité-prix, je reviendrai.", note: 4 },
      { nom: "Sophie", message: "Plats délicieux meilleur coin bouffe.", note: 3 },
      { nom: "Jean-Paul", message: "Ambiance chaleureuse et carte variée.", note: 5 },
      { nom: "Nadia", message: "Les plats sont incroyables !", note: 4 }
    ];
    localStorage.setItem("avis", JSON.stringify(avisList));
  }

  avisList.forEach(avis => ajouterAvis(avis.nom, avis.message, avis.note));
}
//scroll top
// Afficher le bouton quand on descend
window.addEventListener("scroll", function () {
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (window.scrollY > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

// Remonter en haut quand on clique
document.getElementById("scrollTopBtn").addEventListener("click", function (e) {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});