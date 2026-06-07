let agenda = {
  contacts: [
    { nome: 'Nicola', telefono: '3331111111' },
    { nome: 'Lorenzo', telefono: '3332222222' },
    { nome: 'Paola', telefono: '3333333333' },
    { nome: 'Jenny', telefono: '3334444444' }
  ],

  mostraTutti() {
    this.contacts.forEach(contatto => {
      console.log(`${contatto.nome}: ${contatto.telefono}`);
    });
  },

  mostraContatto(nomeTarget) {
    let contatto = this.contacts.find(c => c.nome.toLowerCase() === nomeTarget.toLowerCase());
    if (contatto) {
      console.log(`Trovato: ${contatto.nome} - Tel: ${contatto.telefono}`);
    } else {
      console.error(`Errore: Contatto '${nomeTarget}' non presente in agenda.`);
    }
  },

  aggiungiContatto(nome, telefono) {

    if (this.contacts.some(c => c.nome.toLowerCase() === nome.toLowerCase())) {
      console.error(`Errore: Un contatto con il nome '${nome}' esiste già.`);
      return;
    }
    this.contacts.push({ nome: nome, telefono: telefono });
    console.log(`Successo: Contatto '${nome}' aggiunto all'agenda.`);
  },

  eliminaContatto(nomeTarget) {
    let indice = this.contacts.findIndex(c => c.nome.toLowerCase() === nomeTarget.toLowerCase());
    if (indice !== -1) {
      this.contacts.splice(indice, 1);
      console.log(`Successo: Contatto '${nomeTarget}' eliminato.`);
    } else {
      console.error(`Errore: Impossibile eliminare. '${nomeTarget}' non trovato.`);
    }
  },

  modificaContatto(nomeTarget, nuovoTelefono) {
    let contatto = this.contacts.find(c => c.nome.toLowerCase() === nomeTarget.toLowerCase());
    if (contatto) {
      contatto.telefono = nuovoTelefono;
      console.log(`Successo: Il numero di '${contatto.nome}' è stato aggiornato.`);
    } else {
      console.error(`Errore: Impossibile modificare. '${nomeTarget}' non trovato.`);
    }
  }
};
agenda.mostraTutti();
agenda.mostraContatto('Paola');
agenda.aggiungiContatto('Marco', '3335555555');
agenda.modificaContatto('Nicola', '0000000000');
agenda.eliminaContatto('Jenny');
agenda.mostraTutti();