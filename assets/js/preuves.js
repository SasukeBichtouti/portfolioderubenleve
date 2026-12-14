/* Ajouter les preuves réelles ici, après avoir copié les fichiers dans docs/preuves/.
   Exemple (à décommenter seulement si le fichier existe) :
   calculatrices: [{label:'Capture du site', file:'calculatrice.png'}],
   Les identifiants sont : calculatrices, fc99, systemes, equipes, pointage.
   Ne pas publier de code ou données d'entreprise sans autorisation. */
(function(){
  'use strict';
  var preuves={};
  document.querySelectorAll('[data-evidence]').forEach(function(host){
    (preuves[host.dataset.evidence]||[]).forEach(function(item){
      var link=document.createElement('a'); link.href='docs/preuves/'+encodeURIComponent(item.file);
      link.textContent=item.label; link.target='_blank';link.rel='noopener';host.appendChild(link);
    });
  });
})();
