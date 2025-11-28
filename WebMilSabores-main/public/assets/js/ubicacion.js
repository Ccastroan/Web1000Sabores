// Datos simples (puedes ampliar cuando quieras)
const REGIONES_CL = {
  "Arica y Parinacota": ["Arica","Camarones","Putre","General Lagos"],
  "Tarapacá": ["Iquique","Alto Hospicio","Pozo Almonte","Camiña","Colchane","Huara","Pica"],
  "Antofagasta": ["Antofagasta","Mejillones","Sierra Gorda","Taltal","Calama","Ollagüe","San Pedro de Atacama"],
  "Valparaíso": ["Valparaíso","Viña del Mar","Concón","Quilpué","Villa Alemana","Quillota","San Antonio"],
  "Metropolitana de Santiago": ["Santiago","Puente Alto","Maipú","La Florida","Las Condes","Ñuñoa","Providencia","Recoleta","Independencia","Pudahuel","Renca"],
  "Biobío": ["Concepción","Talcahuano","Hualpén","San Pedro de la Paz","Coronel","Lota","Los Ángeles"]
};

document.addEventListener("DOMContentLoaded", function () {
  const selRegion = document.getElementById("region");
  const selComuna = document.getElementById("comuna");

  // 1) Llenar regiones
  const optsRegion = ['<option value="">-- Seleccione la región --</option>']
    .concat(Object.keys(REGIONES_CL).map(r => `<option value="${r}">${r}</option>`));
  selRegion.innerHTML = optsRegion.join("");

  // 2) Cambiar región → habilitar y llenar comunas
  selRegion.addEventListener("change", function () {
    const region = selRegion.value;
    if (!region) {
      selComuna.innerHTML = '<option value="">-- Seleccione la comuna --</option>';
      selComuna.disabled = true;
      return;
    }
    const comunas = REGIONES_CL[region] || [];
    const optsComuna = ['<option value="">-- Seleccione la comuna --</option>']
      .concat(comunas.map(c => `<option value="${c}">${c}</option>`));
    selComuna.innerHTML = optsComuna.join("");
    selComuna.disabled = false;
  });
});
