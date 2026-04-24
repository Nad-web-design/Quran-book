// ===== JOURNAL SIMPLIFIÉ - 2 ÉCRANS =====
// ÉCRAN 1: Mes Fiches (liste)
// ÉCRAN 2: Éditeur de fiche (formulaire unifié)

window.createNewFiche = () => {
  sessionStorage.setItem('journalScreen', 'editor');
  sessionStorage.removeItem('editingFicheKey');
  profiles[currentProfile].lastSourate = null;
  localStorage.setItem('profiles', JSON.stringify(profiles));
  renderJournal();
};

window.editFiche = (ficheKey) => {
  sessionStorage.setItem('journalScreen', 'editor');
  sessionStorage.setItem('editingFicheKey', ficheKey);
  profiles[currentProfile].lastSourate = sourates.find(s => `${s.num} - ${s.name}` === ficheKey);
  localStorage.setItem('profiles', JSON.stringify(profiles));
  renderJournal();
};

window.deleteFiche = (ficheKey) => {
  styledConfirm('Supprimer la fiche', `Êtes-vous sûr de vouloir supprimer la fiche "${ficheKey}" ?`).then(confirmed => {
    if (confirmed) {
      delete profiles[currentProfile].notes[ficheKey];
      localStorage.setItem('profiles', JSON.stringify(profiles));
      renderJournal();
    }
  });
};

window.downloadFichePDF = (ficheKey) => {
  const note = profiles[currentProfile].notes[ficheKey];
  if (!note) {
    styledAlert('Fiche non trouvée');
    return;
  }
  
  // Créer un élément HTML pour le PDF
  const htmlContent = document.createElement('div');
  htmlContent.style.cssText = 'font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; color: #333; background: white;';
  
  // En-tête
  htmlContent.innerHTML = `
    <div style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #4CAF50; padding-bottom: 20px;">
      <h1 style="margin: 0; color: #1976D2; font-size: 28px; font-weight: bold;">FICHE D'ÉTUDE APPROFONDIE</h1>
      <h2 style="margin: 10px 0 0 0; color: #666; font-size: 20px;">${ficheKey}</h2>
    </div>
    
    <!-- 📌 INFOS -->
    <div style="margin-bottom: 25px;">
      <h3 style="color: #1E88E5; font-size: 16px; font-weight: bold; margin-bottom: 12px; border-left: 4px solid #1E88E5; padding-left: 12px;">📌 INFOS</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr style="background-color: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; width: 30%;">Nom (FR)</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${note.infos?.nom || '-'}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Lieu</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${note.infos?.lieu || '-'}</td>
        </tr>
        <tr style="background-color: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Nombre de versets</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${note.infos?.versets || '-'}</td>
        </tr>
      </table>
    </div>
    
    <!-- 📖 CONTEXTE -->
    <div style="margin-bottom: 25px;">
      <h3 style="color: #1E88E5; font-size: 16px; font-weight: bold; margin-bottom: 12px; border-left: 4px solid #1E88E5; padding-left: 12px;">📖 CONTEXTE</h3>
      <div style="margin-bottom: 12px;">
        <strong>Pourquoi ?</strong><br>
        <div style="background-color: #f9f9f9; padding: 10px; border-left: 3px solid #1E88E5; margin-top: 5px;">
          ${(note.contexte?.pourquoi || '(À remplir)').replace(/\n/g, '<br>')}
        </div>
      </div>
      <div>
        <strong>À qui s'adresse-t-elle ?</strong><br>
        <div style="background-color: #f9f9f9; padding: 10px; border-left: 3px solid #1E88E5; margin-top: 5px;">
          ${(note.contexte?.adresse || '(À remplir)').replace(/\n/g, '<br>')}
        </div>
      </div>
    </div>
    
    <!-- 📚 TEXTE -->
    <div style="margin-bottom: 25px;">
      <h3 style="color: #1E88E5; font-size: 16px; font-weight: bold; margin-bottom: 12px; border-left: 4px solid #1E88E5; padding-left: 12px;">📚 TEXTE</h3>
      ${note.comprehension?.parties && note.comprehension.parties.length > 0 ? 
        note.comprehension.parties.map((p, i) => `
          <div style="margin-bottom: 12px; background-color: #f9f9f9; padding: 10px; border-radius: 4px;">
            <strong>Partie ${i+1} - Versets ${p.versets}</strong><br>
            <em>Idée :</em> ${p.idee || '-'}
          </div>
        `).join('') 
        : '<div style="color: #999;">Aucune partie</div>'}
    </div>
    
    <!-- 💡 COMPRÉHENSION -->
    <div style="margin-bottom: 25px;">
      <h3 style="color: #1E88E5; font-size: 16px; font-weight: bold; margin-bottom: 12px; border-left: 4px solid #1E88E5; padding-left: 12px;">💡 COMPRÉHENSION</h3>
      <div style="margin-bottom: 12px;">
        <strong>Résumé :</strong><br>
        <div style="background-color: #fffef0; padding: 10px; margin-top: 5px; border-radius: 4px;">
          ${(note.comprehension?.resume || '(À remplir)').replace(/\n/g, '<br>')}
        </div>
      </div>
      <div style="margin-bottom: 12px;">
        <strong>Thème principal :</strong><br>
        <div style="background-color: #fffef0; padding: 10px; margin-top: 5px; border-radius: 4px;">
          ${note.comprehension?.theme || '(À remplir)'}
        </div>
      </div>
      <div>
        <strong>Objectif de la sourate :</strong><br>
        <div style="background-color: #fffef0; padding: 10px; margin-top: 5px; border-radius: 4px;">
          ${(note.comprehension?.objectif || '(À remplir)').replace(/\n/g, '<br>')}
        </div>
      </div>
    </div>
    
    <!-- 📝 MOTS-CLÉS -->
    <div style="margin-bottom: 25px;">
      <h3 style="color: #1E88E5; font-size: 16px; font-weight: bold; margin-bottom: 12px; border-left: 4px solid #1E88E5; padding-left: 12px;">📝 MOTS-CLÉS</h3>
      ${note.motscles?.mots && note.motscles.mots.length > 0 ? 
        '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">' +
        note.motscles.mots.map(m => `
          <div style="background-color: #f9f9f9; padding: 10px; border-radius: 4px; border-left: 3px solid #1E88E5;">
            <strong>${m.arabe}</strong><br>
            <em>${m.sens || '-'}</em>
          </div>
        `).join('') +
        '</div>'
        : '<div style="color: #999;">Aucun mot-clé</div>'}
    </div>
    
    <!-- ❤️ IMPACT -->
    <div style="margin-bottom: 25px;">
      <h3 style="color: #1E88E5; font-size: 16px; font-weight: bold; margin-bottom: 12px; border-left: 4px solid #1E88E5; padding-left: 12px;">❤️ IMPACT</h3>
      <div style="margin-bottom: 12px;">
        <strong>Verset qui t'a touché :</strong><br>
        <div style="background-color: #f0f5ff; padding: 10px; margin-top: 5px; border-radius: 4px;">
          ${note.impact?.versetTouche || '(À remplir)'}
        </div>
      </div>
      <div style="margin-bottom: 12px;">
        <strong>Question que ça te pose :</strong><br>
        <div style="background-color: #f0f5ff; padding: 10px; margin-top: 5px; border-radius: 4px;">
          ${(note.impact?.question || '(À remplir)').replace(/\n/g, '<br>')}
        </div>
      </div>
      <div>
        <strong>Ce que tu dois changer :</strong><br>
        <div style="background-color: #f0f5ff; padding: 10px; margin-top: 5px; border-radius: 4px;">
          ${(note.impact?.changer || '(À remplir)').replace(/\n/g, '<br>')}
        </div>
      </div>
    </div>
    
    <!-- 🕌 PRIÈRE -->
    <div style="margin-bottom: 25px;">
      <h3 style="color: #1E88E5; font-size: 16px; font-weight: bold; margin-bottom: 12px; border-left: 4px solid #1E88E5; padding-left: 12px;">🕌 PRIÈRE</h3>
      <div style="margin-bottom: 12px;">
        <strong>À quoi penser en priant ?</strong><br>
        <div style="background-color: #f0f5ff; padding: 10px; margin-top: 5px; border-radius: 4px;">
          ${(note.priere?.penser || '(À remplir)').replace(/\n/g, '<br>')}
        </div>
      </div>
      <div style="margin-bottom: 12px;">
        <strong>Versets à réciter :</strong><br>
        <div style="background-color: #f0f5ff; padding: 10px; margin-top: 5px; border-radius: 4px;">
          ${note.priere?.versets || '(À remplir)'}
        </div>
      </div>
      <div>
        <strong>Mon intention :</strong><br>
        <div style="background-color: #f0f5ff; padding: 10px; margin-top: 5px; border-radius: 4px;">
          ${(note.priere?.intention || '(À remplir)').replace(/\n/g, '<br>')}
        </div>
      </div>
    </div>
    
    <!-- 📊 SUIVI -->
    <div style="margin-bottom: 25px;">
      <h3 style="color: #1E88E5; font-size: 16px; font-weight: bold; margin-bottom: 12px; border-left: 4px solid #1E88E5; padding-left: 12px;">📊 SUIVI</h3>
      <table style="width: 100%; border-collapse: collapse;">
        <tr style="background-color: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold; width: 40%;">Date d'étude</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${note.suivi?.journalBord?.dateEtude || '-'}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Date de prière</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${note.suivi?.journalBord?.datePriere || '-'}</td>
        </tr>
        <tr style="background-color: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Date de mémorisation</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${note.suivi?.journalBord?.dateMemorisation || '-'}</td>
        </tr>
      </table>
      ${note.suivi?.notesService && note.suivi.notesService.length > 0 ? `
        <div style="margin-top: 12px;">
          <strong>Notes :</strong><br>
          <ul style="background-color: #f9f9f9; padding: 15px 15px 15px 30px; margin-top: 5px; border-radius: 4px;">
            ${note.suivi.notesService.map(n => `<li>${n}</li>`).join('')}
          </ul>
        </div>
      ` : ''}
    </div>
    
    <!-- Pied de page -->
    <div style="border-top: 2px solid #ddd; padding-top: 15px; margin-top: 30px; text-align: center; font-size: 12px; color: #999;">
      <p>Généré le ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}</p>
      <p>Fiche d'étude approfondie du Coran</p>
    </div>
  `;
  
  // Options pour html2pdf
  const opt = {
    margin: 10,
    filename: `Fiche_${ficheKey.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
  };
  
  // Générer le PDF
  html2pdf().set(opt).from(htmlContent).save();
};

window.backToJournalList = () => {
  sessionStorage.setItem('journalScreen', 'list');
  sessionStorage.removeItem('editingFicheKey');
  renderJournal();
};

window.loadJournalForm = () => {
  const editingKey = sessionStorage.getItem('editingFicheKey');
  const note = editingKey ? profiles[currentProfile].notes[editingKey] : {};
  const sourate = profiles[currentProfile].lastSourate;
  
  if (sourate) {
    document.getElementById('journal-sourate').value = `${sourate.num}|${sourate.name}`;
    document.getElementById('journal-nom').value = note?.infos?.nom || sourate.name;
    document.getElementById('journal-lieu').value = note?.infos?.lieu || '';
    document.getElementById('journal-versets').value = sourate.v;
  }
  
  // Contexte
  document.getElementById('journal-contexte-pourquoi').value = note?.contexte?.pourquoi || '';
  document.getElementById('journal-contexte-adresse').value = note?.contexte?.adresse || '';
  
  // Compréhension
  document.getElementById('journal-resume').value = note?.comprehension?.resume || '';
  document.getElementById('journal-theme').value = note?.comprehension?.theme || '';
  document.getElementById('journal-objectif').value = note?.comprehension?.objectif || '';
  
  // Impact
  document.getElementById('journal-verset-touche').value = note?.impact?.versetTouche || '';
  document.getElementById('journal-question').value = note?.impact?.question || '';
  document.getElementById('journal-changer').value = note?.impact?.changer || '';
  
  // Prière
  document.getElementById('journal-priere-penser').value = note?.priere?.penser || '';
  document.getElementById('journal-priere-versets').value = note?.priere?.versets || '';
  document.getElementById('journal-priere-intention').value = note?.priere?.intention || '';
  
  // Suivi
  document.getElementById('journal-suivi-etude').value = note?.suivi?.journalBord?.dateEtude || '';
  document.getElementById('journal-suivi-priere').value = note?.suivi?.journalBord?.datePriere || '';
  document.getElementById('journal-suivi-memorisation').value = note?.suivi?.journalBord?.dateMemorisation || '';
  document.getElementById('journal-suivi-notes').value = note?.suivi?.notesService?.join('\n') || '';
  
  // Charger les parties du texte
  const texteContainer = document.getElementById('texte-container');
  if (note?.comprehension?.parties && note.comprehension.parties.length > 0) {
    note.comprehension.parties.forEach((partie, idx) => {
      addTextePart();
      document.querySelectorAll('.partie-versets')[idx].value = partie.versets;
      document.querySelectorAll('.partie-idee')[idx].value = partie.idee;
    });
  }
  
  // Charger les mots-clés
  const motsContainer = document.getElementById('mots-container');
  if (note?.motscles?.mots && note.motscles.mots.length > 0) {
    note.motscles.mots.forEach((mot, idx) => {
      addMotCle();
      document.querySelectorAll('.mot-arabe')[idx].value = mot.arabe;
      document.querySelectorAll('.mot-sens')[idx].value = mot.sens;
    });
  }
};

window.updateSourateInfo = () => {
  const select = document.getElementById('journal-sourate');
  const value = select?.value;
  
  if (!value) return;
  
  const [numStr, name] = value.split('|');
  const num = parseInt(numStr, 10);
  const sourate = sourates.find(s => s.num === num && s.name === name);
  
  if (sourate) {
    profiles[currentProfile].lastSourate = sourate;
    localStorage.setItem('profiles', JSON.stringify(profiles));
    
    document.getElementById('journal-nom').value = sourate.name;
    document.getElementById('journal-versets').value = sourate.v;
    
    // Si métadonnées disponibles
    if (sourateMeta && sourateMeta[num]) {
      document.getElementById('journal-lieu').value = sourateMeta[num].revelation === 'Médine' ? 'Médinoise' : 'Mecquoise';
    }
  }
};

window.addTextePart = () => {
  const container = document.getElementById('texte-container');
  const count = container.querySelectorAll('.partie-versets').length + 1;
  
  const div = document.createElement('div');
  div.style.cssText = 'background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;display:flex;gap:12px;align-items:flex-start';
  div.innerHTML = `
    <div style="background:var(--gold);color:#fff;padding:8px 12px;border-radius:6px;font-weight:600;white-space:nowrap;min-width:70px;text-align:center">Part. ${count}</div>
    <div style="flex:1;display:flex;flex-direction:column;gap:8px">
      <input type="text" class="partie-versets" placeholder="Versets (ex : 4-6)" style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:6px;padding:10px;color:var(--text);font-size:12px;outline:none" />
      <input type="text" class="partie-idee" placeholder="Idée principale..." style="width:100%;background:var(--card-light);border:1px solid var(--border);border-radius:6px;padding:10px;color:var(--text);font-size:12px;outline:none" />
    </div>
    <button onclick="this.parentElement.remove()" style="background:none;border:1px solid var(--border);border-radius:6px;padding:6px 8px;cursor:pointer;color:var(--muted);font-size:16px;flex-shrink:0">✕</button>
  `;
  container.appendChild(div);
};

window.addMotCle = () => {
  const container = document.getElementById('mots-container');
  
  const div = document.createElement('div');
  div.style.cssText = 'background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:center';
  div.innerHTML = `
    <input type="text" class="mot-arabe" placeholder="Mot arabe" style="background:var(--card-light);border:1px solid var(--border);border-radius:6px;padding:10px;color:var(--text);font-size:12px;outline:none" />
    <input type="text" class="mot-sens" placeholder="Sens / explication" style="background:var(--card-light);border:1px solid var(--border);border-radius:6px;padding:10px;color:var(--text);font-size:12px;outline:none" />
    <button onclick="this.parentElement.remove()" style="background:#ffebee;border:none;border-radius:6px;padding:10px 12px;cursor:pointer;color:#d32f2f;font-size:16px;font-weight:bold">✕</button>
  `;
  container.appendChild(div);
};

window.saveJournalForm = () => {
  const sourate = profiles[currentProfile].lastSourate;
  if (!sourate) {
    alert('Sélectionne une sourate d\'abord');
    return;
  }
  
  const ficheKey = `${sourate.num} - ${sourate.name}`;
  
  if (!profiles[currentProfile].notes[ficheKey]) {
    profiles[currentProfile].notes[ficheKey] = {};
  }
  
  const note = profiles[currentProfile].notes[ficheKey];
  
  // Infos
  note.infos = {
    nom: document.getElementById('journal-nom').value,
    lieu: document.getElementById('journal-lieu').value,
    versets: document.getElementById('journal-versets').value
  };
  
  // Contexte
  note.contexte = {
    pourquoi: document.getElementById('journal-contexte-pourquoi').value,
    adresse: document.getElementById('journal-contexte-adresse').value
  };
  
  // Texte (parties)
  note.comprehension = note.comprehension || {};
  note.comprehension.parties = Array.from(document.querySelectorAll('.partie-versets')).map((el, idx) => ({
    versets: el.value,
    idee: document.querySelectorAll('.partie-idee')[idx]?.value || ''
  })).filter(p => p.versets);
  
  // Compréhension
  note.comprehension.resume = document.getElementById('journal-resume').value;
  note.comprehension.theme = document.getElementById('journal-theme').value;
  note.comprehension.objectif = document.getElementById('journal-objectif').value;
  
  // Mots-clés
  note.motscles = {
    mots: Array.from(document.querySelectorAll('.mot-arabe')).map((el, idx) => ({
      arabe: el.value,
      sens: document.querySelectorAll('.mot-sens')[idx]?.value || ''
    })).filter(m => m.arabe)
  };
  
  // Impact
  note.impact = {
    versetTouche: document.getElementById('journal-verset-touche').value,
    question: document.getElementById('journal-question').value,
    changer: document.getElementById('journal-changer').value
  };
  
  // Prière
  note.priere = {
    penser: document.getElementById('journal-priere-penser').value,
    versets: document.getElementById('journal-priere-versets').value,
    intention: document.getElementById('journal-priere-intention').value
  };
  
  // Suivi
  const notesText = document.getElementById('journal-suivi-notes').value;
  note.suivi = note.suivi || {};
  note.suivi.journalBord = {
    dateEtude: document.getElementById('journal-suivi-etude').value,
    datePriere: document.getElementById('journal-suivi-priere').value,
    dateMemorisation: document.getElementById('journal-suivi-memorisation').value
  };
  note.suivi.notesService = notesText ? notesText.split('\n').filter(l => l.trim()) : [];
  
  if (!note.suivi.timestamp) {
    note.suivi.timestamp = new Date().toISOString();
  }
  
  localStorage.setItem('profiles', JSON.stringify(profiles));
  showSaveNotification();
  
  setTimeout(() => {
    backToJournalList();
  }, 1500);
};

window.showSaveNotification = () => {
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:10000;animation:fadeIn 0.3s ease';
  
  const modal = document.createElement('div');
  modal.style.cssText = 'background:var(--card);border-radius:16px;padding:24px;box-shadow:0 8px 32px rgba(0,0,0,0.3);max-width:300px;width:90%;animation:slideUp 0.3s ease;border:1px solid var(--border);text-align:center';
  modal.innerHTML = `
    <p style="color:var(--gold);margin:0 0 16px;font-size:28px;font-weight:700">✅</p>
    <p style="color:var(--text);margin:0;font-size:14px;font-weight:600">Fiche enregistrée !</p>
  `;
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
  
  setTimeout(() => {
    overlay.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => overlay.remove(), 300);
  }, 2000);
};
