(function () {
  const ids = {
    defrost:"binary_sensor.heatingpump_labor_abtaubetrieb_vorlaufig", rest:"sensor.heatingpump_labor_reststillstandszeit_vorlaufig", outdoor:"sensor.heatingpump_aussentemperatur", status:"sensor.heatingpump_aktueller_betriebsstatus",
    power:"sensor.heatingpump_elektrische_leistung_berechnet",
    pv:"sensor.total_dc_power", house:"sensor.load_power", battery:"sensor.battery_level",
    charging:"binary_sensor.battery_charging", discharging:"binary_sensor.battery_discharging", batteryWatts:"sensor.signed_battery_power",
    import:"sensor.import_power", export:"sensor.export_power",
    fan:"sensor.heatingpump_lufterleistung_relativ", frequency:"sensor.heatingpump_verdichterfrequenz_ist",
    feed:"sensor.heatingpump_vorlauf_wp", return:"sensor.heatingpump_rucklauf_heizung",
    flow:"sensor.heatingpump_volumenstrom", pressure:"sensor.heatingpump_heizungsdruck",
    nhzHours:"sensor.heatingpump_nhz_laufzeit_laut_can",
    nhzStage:"sensor.heatingpump_nhz_stufe_can_vorlaufig",
    nhzCommand:"binary_sensor.heatingpump_nhz_ansteuerung_vorlaufig",
    traceHeater:"binary_sensor.heatingpump_rohrbegleitheizung_relaissignal_vorlaufig",
    circulationOutput:"binary_sensor.heatingpump_zirkulation_wpm_ausgang_vorlaufig",
    buffer:"sensor.heatingpump_puffertemperatur", bufferTarget:"sensor.heatingpump_puffer_solltemperatur",
    hot:"sensor.heatingpump_warmwassertemperatur", hotTarget:"sensor.heatingpump_speicher_soll_temperatur",
    floor:"sensor.heatingpump_vorlauf_fussbodenheizung", room:"sensor.heatingpump_fek_raumtemperatur",
    valve:"sensor.heatingpump_umschaltventil_betriebsrichtung_vorlaufig", bufferPump:"binary_sensor.heatingpump_pufferladepumpe_wpm_relaissignal_vorlaufig",
    hotPump:"binary_sensor.heatingpump_warmwasserladepumpe_wpm_relaissignal_vorlaufig", floorPump:"binary_sensor.heatingpump_heizkreispumpe_wpm_relaissignal_vorlaufig"
  };
  const styles = `<style>
    :host{display:block;color:var(--primary-text-color);font:inherit;--cyan:#80e2f0;--muted:var(--secondary-text-color)}
    *{box-sizing:border-box}ha-card{display:block;padding:clamp(12px,2.6vw,28px);border-radius:18px;border:1px solid var(--divider-color);background:var(--ha-card-background,var(--card-background-color));color:var(--primary-text-color)}
    h1,h2,p{margin:0}h1{font-size:clamp(24px,4vw,38px);letter-spacing:-.035em;line-height:1.12}
    h2{font-size:17px}p{color:var(--muted);line-height:1.5;font-size:13px}
    header{display:flex;justify-content:space-between;align-items:center;padding:0 0 17px;gap:14px;flex-wrap:wrap}
    header p{margin-top:5px}.summary{display:flex;flex-wrap:wrap;gap:8px}.summary span{min-width:104px;padding:7px 10px;border-left:2px solid #508094;background:color-mix(in srgb,var(--primary-color) 7%,var(--card-background-color));border-radius:0 6px 6px 0}.summary small{display:block;color:var(--muted);font-size:11px;margin-bottom:3px}.summary b{font-size:15px}
    section{border:1px solid var(--divider-color);border-radius:13px;background:color-mix(in srgb,var(--primary-color) 7%,var(--card-background-color));overflow:hidden}
    section+section{margin-top:12px}.section-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:12px;background:color-mix(in srgb,var(--primary-color) 7%,var(--card-background-color))}
    .controls{display:flex;gap:6px;flex-wrap:wrap}button{font:inherit;font-size:12px;border-radius:7px;border:1px solid var(--divider-color);background:color-mix(in srgb,var(--primary-color) 7%,var(--card-background-color));color:var(--primary-text-color);padding:5px 8px;cursor:pointer}button:focus-visible,.canvas:focus-visible{outline:2px solid #89e5e9;outline-offset:-2px}button[aria-pressed=true]{background:color-mix(in srgb,var(--primary-color) 28%,var(--card-background-color));border-color:#89d0db}
    .canvas{overflow:auto;scrollbar-color:#456579 #0b1e2b}.canvas svg{display:block;width:100%;min-width:0;height:auto;font-family:system-ui,sans-serif;font-variant-numeric:tabular-nums}
    .canvas.zoom svg{min-width:1120px}.name{fill:var(--primary-text-color);font-size:16px;font-weight:650}.value{fill:var(--primary-text-color);font-size:19px;font-weight:750}.info{fill:var(--secondary-text-color);font-size:13px}.hot-hint{fill:color-mix(in srgb,#ff802d 62%,var(--primary-text-color))}.cold-hint{fill:color-mix(in srgb,#94dfff 43%,var(--primary-text-color))}.on{fill:color-mix(in srgb,#81ecc4 43%,var(--primary-text-color))}
    .pipe{fill:none;stroke-linecap:round;stroke-linejoin:round}.move{fill:none;stroke-width:4.8;stroke-linecap:round;stroke-dasharray:2 13;animation:stream 1s linear infinite}
    .fan{animation:spin 1.25s linear infinite} @keyframes thawPulse{0%,100%{opacity:1}50%{opacity:.42}} .thawActive{animation:thawPulse 1.8s ease-in-out infinite} .paused .thawActive{animation-play-state:paused} @media(prefers-reduced-motion:reduce){.thawActive{animation:none}}.paused .move,.paused .fan{animation-play-state:paused}
    @keyframes stream{from{stroke-dashoffset:0}to{stroke-dashoffset:-30}}@keyframes spin{to{transform:rotate(360deg)}}
    @media(prefers-reduced-motion:reduce){.move,.fan{animation:none}}.legend{border-top:1px solid var(--divider-color);padding:9px 12px;display:flex;gap:14px;flex-wrap:wrap;color:var(--muted);font-size:12px}
    .legend span{display:inline-flex;gap:6px;align-items:center}.legend i{width:19px;height:3px;border-radius:5px;background:var(--line)}
    .note{margin-top:9px;font-size:11px}
    :host{container-type:inline-size;min-width:0}
    .canvas svg.portrait{display:none}
    @container (min-width:761px){
 ha-card{padding:10px}header{padding:0 6px 8px}header p{display:none}h1{font-size:19px}h2{font-size:15px}
 .summary span{padding:2px 8px;display:flex;align-items:center;gap:7px}.summary strong{font-size:14px}
 .section-head{padding:5px 12px}section+section{margin-top:8px}button{padding:4px 8px}
 .canvas:not(.zoom) svg{max-width:1000px;margin:auto}.legend{padding:5px 10px}
 }
 @container (max-width:760px){
     ha-card{padding:9px}
     .canvas:not(.zoom)>svg:not(.portrait){display:none}
     .canvas:not(.zoom)>svg.portrait{display:block}
     .portrait .info{font-size:17px;font-weight:520}
     .portrait .name{font-size:19px}
     .portrait .value{font-size:21px}
     .electrical .portrait .info{font-size:15px}
     .section-head{padding:9px 10px}h2{font-size:15px}button{font-size:11px;padding:5px 7px}
     header{gap:9px;padding-bottom:10px}.summary{flex-wrap:wrap}
     .legend{gap:9px;font-size:11px;padding:8px}
    }
    </style>`;
  const artwork = `<defs>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="var(--divider-color)" stroke-opacity=".38" stroke-width="1"/></pattern>
    <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#e4f1f4"/><stop offset="1" stop-color="#7795a6"/></linearGradient>
    <linearGradient id="tank"><stop stop-color="#7fa3b3"/><stop offset=".26" stop-color="#d6edf3"/><stop offset=".59" stop-color="#adccd7"/><stop offset="1" stop-color="#688a9b"/></linearGradient>
    <linearGradient id="panel" x2="0" y2="1"><stop stop-color="#416e9e"/><stop offset="1" stop-color="#173755"/></linearGradient>
    <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#16425b"/><stop offset="1" stop-color="#102938"/></linearGradient>
    <linearGradient id="slab" x2="0" y2="1"><stop stop-color="#a8bac6"/><stop offset="1" stop-color="#4c6377"/></linearGradient>
    <g id="pv"><ellipse cx="51" cy="70" rx="47" ry="5" fill="#07131d"/><path d="M23 55v14m54-14v14" stroke="#98b2be" stroke-width="4"/><path d="M14 24h65l16 37H2z" fill="url(#panel)" stroke="#bcdae6" stroke-width="2"/><path d="M22 36h62m-69 12h74M30 25l-7 36m24-36v36m15-36 9 36" stroke="#9cc8df" opacity=".8"/><circle cx="89" cy="13" r="8" fill="#ffd47f"/><path d="M89 1v3m0 18v4m-13-13h4m18 0h5m-5-8-3 3m-14 8-3 3" stroke="#ffd47f" stroke-width="2" stroke-linecap="round"/></g>
    <g id="house"><ellipse cx="50" cy="70" rx="48" ry="5" fill="#07131d"/><path d="M13 34 48 11l36 23v34H13z" fill="url(#metal)"/><path d="m84 34 14-9v33l-14 10z" fill="#698da2"/><path d="M4 35 48 4l48 26-11 8-37-23-35 26z" fill="#34617b" stroke="#a5c2d0"/><path d="M25 41h15v13H25zm33-16h9v10h-9zm4 16h12v13H62z" fill="#ffd091" stroke="#54788a" stroke-width="2"/><path d="M47 68V48h11v20" fill="#345d74"/></g>
    <g id="battery"><ellipse cx="53" cy="70" rx="31" ry="5" fill="#07131d"/><path d="M28 10h44l9 8v51H22V19z" fill="url(#metal)" stroke="#d5e9ec"/><path d="M71 10l10 8v51H70z" fill="#587b8e"/><rect x="30" y="21" width="32" height="39" rx="3" fill="#163247"/><path d="M37 49h18m-18-7h18m-18-7h18m-18-7h18" stroke="#84dfb8" stroke-width="3"/><path d="M36 65h18" stroke="#577b8d"/></g>
    <g id="grid-pole" stroke="var(--secondary-text-color)" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 70h67M30 70 51 5l23 65M30 70l36-23-28-4 21-16-15-1 10-11m21 55L36 47l30-4-24-16 17-1m-8-17L25 29h53L51 9m0 12L18 45h66L51 21M25 30v7m53-7v7m-60 9v8m66-8v8"/></g>
    <g id="unit"><path d="m6 18 18-13h126l18 13v76H6z" fill="#668999" stroke="#c6dce1" stroke-width="1.5"/><rect x="6" y="18" width="150" height="74" rx="5" fill="url(#metal)" stroke="#d9f0f2"/><rect x="17" y="26" width="64" height="57" rx="6" fill="#173244"/><circle cx="49" cy="55" r="25" fill="#284b5f" stroke="#a6c6d3" stroke-width="2"/><path d="M99 33h41m-41 8h41m-41 8h41m-41 8h41m-41 8h41m-41 8h41" stroke="#4e7185" stroke-width="2" stroke-linecap="round"/><rect x="107" y="26" width="24" height="3" rx="1.5" fill="#35ac8b"/><path d="M20 92v6m112-6v6" stroke="#809dae" stroke-width="6"/></g>
    <path id="blade" d="M0 0c-3-12 4-24 11-17 5 5 2 14-11 17" fill="#a4bfcc" stroke="#d7e8eb" stroke-width="1"/>
    <g id="module"><path d="m12 14 14-12h103l13 12v86H12z" fill="#638a9c" stroke="#b7dae4"/><rect x="12" y="14" width="116" height="85" rx="6" fill="url(#metal)" stroke="#c8e5ed"/><rect x="24" y="26" width="92" height="28" rx="4" fill="#203f51"/><rect x="31" y="32" width="77" height="14" rx="2" fill="#29586b"/><path d="M38 39h16m10 0h34m-68 26h70m-70 8h70m-70 8h70" stroke="#698f9f" stroke-width="2"/></g>
    <g id="tank-shell"><ellipse cx="50" cy="102" rx="46" ry="7" fill="#07141f"/><path d="M9 16v73c0 16 82 16 82 0V16z" fill="url(#tank)" stroke="#a7c6d3" stroke-width="2"/><ellipse cx="50" cy="16" rx="41" ry="12" fill="#bdd5de" stroke="#8daeba" stroke-width="2"/><path d="M23 24h54v58c0 9-54 9-54 0z" fill="url(#glass)" stroke="#d9e9ec"/></g>
    <g id="floor"><path d="M8 49 37 15h101l28 34v17L8 67z" fill="url(#slab)" stroke="#bccfdb" stroke-width="2"/><path d="M8 49 37 15h101l28 34z" fill="#223f54" stroke="#d5e4ed"/><path d="M24 43h118q5 0 2-4l-2-2H40q-5 0-2-4l2-2h93q5 0 2-4l-2-2H46" fill="none" stroke="#ffad75" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 56h148m-148 5h148" stroke="#a8cad7" opacity=".8"/></g>
  </defs>`;
  function graphicScope(svg, prefix) {
    return svg.replace(/id="([\w-]+)"/g, (_, name) => `id="${prefix}-${name}"`)
      .replace(/(href="#|url\(#)([\w-]+)/g, (_, lead, name) => lead + prefix + "-" + name);
  }
  const htmlEscape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const format = (n,d=1) => n.toLocaleString("de-DE",{minimumFractionDigits:d,maximumFractionDigits:d});
  const value = (n, unit, decimals=1) => n === null ? "–" : `${format(n,decimals)} ${unit}`;
  const watts = n => n === null ? "–" : Math.abs(n)>=1000 ? value(Math.abs(n)/1000,"kW",2) : value(Math.abs(n),"W",0);
  const text = (x,y,content,className="info",anchor="middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${className}">${htmlEscape(content)}</text>`;
  const image = (name,x,y) => `<use href="#${name}" x="${x}" y="${y}"/>`;
  const pipe = (path,color,active,width=4,fade=.53) => `<path class="pipe" d="${path}" stroke="${color}" stroke-width="${width}" opacity="${active ? 1 : fade}"/>${active?`<path class="move" d="${path}" stroke="#e9fdff"/>`:""}`;
  const pump = (x,y,state,label) => `<g transform="translate(${x} ${y})"><title>${htmlEscape(label)}</title><path d="M-25 0h50" stroke="#a3bcca" stroke-width="7"/><path d="M-25-6v12m50-12v12" stroke="#c7dee4" stroke-width="4"/><circle r="19" fill="${state==="on"?"#175747":"#193749"}" stroke="${state==="on"?"#7ceac1":"#92b6c7"}" stroke-width="2"/><circle class="${state==="on"?"fan":""}" r="15" stroke-dasharray="14 9.56" fill="none" stroke="${state==="on"?"#88ffe1":"none"}" stroke-width="2"/><circle r="13" fill="#0e2735" stroke="#6d9cad"/><path d="M-4-6 7 0-4 6z" fill="${state==="on"?"#b0ffdf":"#8bb7c7"}"/></g>`;
  const isOn = state => state === "on";
  const pumpText = state => state === "on" ? "Aktiv" : state === "off" ? "Aus" : "Kein Signal";

  class WplFlussschema extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:"open"});
      this.paused = false;
      this.zoomed = false;
      this.shadowRoot.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        if (button.dataset.action === "pause") this.paused = !this.paused;
        if (button.dataset.action === "zoom") this.zoomed = !this.zoomed;
        this.updateControls();
      });
    }
    setConfig() {
      if (!this.ready) {
        this.shadowRoot.innerHTML = `${styles}<ha-card><header><div><h1>Anlage im Fluss</h1><p>WPL 16S Trend · HM Trend · FEK 2</p></div><div class="summary"></div></header>
          <section><div class="section-head"><h2>Stromflüsse im Haus</h2><div class="controls"><button data-action="pause" aria-pressed="false">Animation pausieren</button></div></div><div class="canvas electrical" tabindex="0" aria-label="Stromschema"></div></section>
          <section><div class="section-head"><h2>Hydraulik der Wärmepumpe</h2><div class="controls"><button data-action="zoom" aria-pressed="false">Vergrößern</button></div></div><div class="canvas hydraulic" tabindex="0" aria-label="Hydraulikschema"></div><div class="legend"><span><i style="--line:#f79a68"></i>Vorlauf</span><span><i style="--line:#5fc7ee"></i>Rücklauf</span><span><i style="--line:#84e6bd"></i>Pumpe aktiv</span></div></section>
          <p class="note">Im HM Trend fördert die Ladepumpe das Heizwasser über die Zusatzheizung zum Umschaltventil. Der Pfeil zeigt die aus FE1D ermittelte Betriebsrichtung. Bei aktiver Ladepumpe bewegt sich nur der eindeutig zugeordnete Zweig. Die Fußbodenheizung bezieht Wärme aus dem separaten Puffer. Am HM steht der gemessene Volumenstrom der Anlage. Die WP-Leistung ist ein berechnetes Minutenmittel. Pumpen und WW-Signal zeigen WPM-Anforderungen. NHZ und Rohrbegleitheizung bleiben vorläufig. Die Trinkwasserleitungen sind statisch. Der WPM-Zirkulationsausgang zeigt die Reglerfreigabe, die Pumpe läuft über ihre eigene Zeitschaltuhr.</p></ha-card>`;
        this.ready = true;
      }
      this.render();
    }
    set hass(hass) { this._hass = hass; this.render(); }
    getCardSize() { return 12; }

    updateControls() {
      const pause = this.shadowRoot.querySelector('[data-action="pause"]');
      pause.setAttribute("aria-pressed",String(this.paused));
      this.shadowRoot.querySelector("ha-card").classList.toggle("paused",this.paused);
      const zoom = this.shadowRoot.querySelector('[data-action="zoom"]');
      zoom.setAttribute("aria-pressed",String(this.zoomed));
      zoom.textContent = this.zoomed ? "Anpassen" : "Vergrößern";
      this.shadowRoot.querySelector(".hydraulic").classList.toggle("zoom",this.zoomed);
    }

    render() {
      if (!this.ready || !this._hass) return;
      const read = key => this._hass.states[ids[key]]?.state;
      const snapshot = JSON.stringify(Object.keys(ids).map(read));
      if (snapshot === this.snapshot) return;
      const number = key => {
        const s = read(key);
        return typeof s === "string" && s.trim() && Number.isFinite(Number(s)) ? Number(s) : null;
      };
      const temp = key => value(number(key),"°C");
      const status = read("status");
      this.shadowRoot.querySelector(".summary").innerHTML = `<span><small>Außentemperatur</small><b>${temp("outdoor")}</b></span><span><small>Betriebszustand</small><b>${status && !["unknown","unavailable"].includes(status) ? htmlEscape(status) : "–"}</b></span>`;
      const pv = number("pv"), house = number("house"), imported = number("import"), exported = number("export");
      const charging = isOn(read("charging")), discharging = isOn(read("discharging"));
      const energyColor = "#f6bd64", hotColor = "#f79a68", coldColor = "#5fc7ee";
      const branch = (x,toBus,active) => {
        const path = pipe(toBus ? `M${x} 103V128` : `M${x} 128V103`,energyColor,active,3);
        const arrow = `<path d="M-5 -3L0 3 5 -3" fill="none" stroke="#ffe3a4" stroke-width="2" stroke-linecap="round" transform="translate(${x} 114) rotate(${toBus ? 0 : 180})"/>`;
        return active ? path + arrow : path;
      };
      const compactUnit = (name,icon,x,main,detail) => {
        x=(x-146)/280*144+72;
        return image(icon,x-50,25)+text(x,22,name==="Photovoltaik"?"PV":name==="Batteriespeicher"?"Akku":name==="Haus gesamt"?"Haus":name,"name")+text(x,158,main,"value")+text(x,182,detail.replace("davon WP","WP").replace("PV-Erzeugung","Erzeugung").replace("Entlädt · ","−").replace("Lädt · ","+"),"info");
      };
      const electricUnit = (name,icon,x,main,detail) => image(icon,x-110,25)+text(x+5,45,name,"name","start")+text(x+5,70,main,"value","start")+text(x+5,92,detail,"info","start");
      this.shadowRoot.querySelector(".electrical").innerHTML = graphicScope(`<svg viewBox="0 0 1120 157" role="img" aria-label="Photovoltaik, Hausverbrauch, Batteriespeicher und Netz">
        ${artwork}<rect width="1120" height="157" fill="url(#grid)"/>
        ${pipe("M112 128H952",energyColor,false,3,.72)}
        ${branch(112,true,pv>0)}${branch(392,false,house>0)}${branch(672,discharging,charging||discharging)}${branch(952,imported>exported,imported>0||exported>0)}
        ${[112,392,672,952].map(x=>`<circle cx="${x}" cy="128" r="4" fill="#ffd16d"/>`).join("")}
        ${electricUnit("Photovoltaik","pv",146,watts(pv),"PV-Erzeugung")}
        ${electricUnit("Haus gesamt","house",426,watts(house),`davon WP ${watts(number("power"))}`)}
        ${electricUnit("Batteriespeicher","battery",706,value(number("battery"),"%",0),charging ? `Lädt · ${watts(number("batteryWatts"))}` : discharging ? `Entlädt · ${watts(number("batteryWatts"))}` : read("charging")==="off" && read("discharging")==="off" ? "Ruhe" : "Kein Status")}
        ${electricUnit("Netz","grid-pole",986,watts(imported===null||exported===null?null:imported-exported),imported>exported?"Netzbezug":exported>imported?"Einspeisung":imported===null||exported===null?"–":"Kein Austausch")}
      </svg>`, "electric")+graphicScope(`<svg class="portrait" viewBox="0 0 576 200" role="img" aria-label="Stromflüsse im Haus">
        ${artwork}${pipe("M72 128H504",energyColor,false,3,.8)}
        ${branch(72,true,pv>0)}${branch(216,false,house>0)}${branch(360,discharging,charging||discharging)}${branch(504,imported>exported,imported>0||exported>0)}
        ${[72,216,360,504].map(x=>`<circle cx="${x}" cy="128" r="4" fill="#ecad49"/>`).join("")}
        ${compactUnit("Photovoltaik","pv",146,watts(pv),"PV-Erzeugung")}
        ${compactUnit("Haus gesamt","house",426,watts(house),`davon WP ${watts(number("power"))}`)}
        ${compactUnit("Batteriespeicher","battery",706,value(number("battery"),"%",0),charging ? `Lädt · ${watts(number("batteryWatts"))}` : discharging ? `Entlädt · ${watts(number("batteryWatts"))}` : read("charging")==="off" && read("discharging")==="off" ? "Ruhe" : "Kein Status")}
        ${compactUnit("Netz","grid-pole",986,watts(imported===null||exported===null?null:imported-exported),imported>exported?"Netzbezug":exported>imported?"Einspeisung":imported===null||exported===null?"–":"Kein Austausch")}
      </svg>`, "powerMobile");
      const bufferState = read("bufferPump"), hotState = read("hotPump"), floorState = read("floorPump");
      const primaryActive=isOn(bufferState), floorActive=isOn(floorState);
      const dir=read("valve"), heating=dir==="Heizweg", dhw=dir==="Warmwasser";
      const hotActive=primaryActive && dhw, bufferActive=primaryActive && heating;
      const way=heating?"Heizpuffer":dhw?"Warmwasser":dir==="Abweichung"?"Abweichung":"Unbekannt";
      const angle=dhw?-90:heating?90:0;
      const previous=this.m3angle;
      this.m3angle=angle;
      const animate=angle && previous && previous!==angle && !this.paused && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      
      // Each return path is drawn from the load back towards the source.
      const route = (out,back,enabled) => pipe(out,hotColor,enabled)+pipe(back,coldColor,enabled);
      const pumpInfo = (x,y,state) => text(x,y,pumpText(state),state==="on"?"info on":"info");
      const relayValue = state => state === "on" ? "Ein" : state === "off" ? "Aus" : "Unbekannt";
      const relayLine = (x,y,label,state) => text(x,y,label + " · " + relayValue(state),state==="on"?"info on":"info");
      const nhzStage = number("nhzStage");
      const nhzActive = read("nhzCommand") === "on";
      const nhzLabel = nhzActive ? ([1,2,3].includes(nhzStage) ? "Stufe " + nhzStage + " angefordert" : "Angefordert · Stufe unbekannt") : relayValue(read("nhzCommand"));
      const traceState = read("traceHeater");
      const circulationState = read("circulationOutput");
      this.shadowRoot.querySelector(".hydraulic").innerHTML = graphicScope(`<svg viewBox="0 0 1120 422" role="img" aria-label="Wärmepumpe, gemeinsame Ladepumpe, Umschaltventil, Hydraulikmodul mit elektrischer Zusatzheizung, Warmwasserspeicher mit Zapfstelle und Zirkulationsrücklauf, Heizpuffer und Fußbodenheizung">
        ${artwork}<rect width="1120" height="422" fill="url(#grid)"/>
        <rect x="248" y="40" width="337" height="326" rx="18" fill="#498fa8" fill-opacity=".09" stroke="#59899e" stroke-width="1.5"/>
        <path d="M266 83H567M266 267H518M550 267H567" stroke="#578299" opacity=".58"/>
        ${text(416,69,"HM Trend · Hydraulikmodul","value")}
        ${pipe("M214 200H535",hotColor,primaryActive)}
        ${pipe("M646 399H246Q227 399 227 380V254Q227 244 217 244H214",coldColor,primaryActive)}
        ${route("M535 200V126Q535 111 550 111H593Q608 111 608 98Q608 85 622 85H738","M738 124H661Q646 124 646 139V293M646 313V399",hotActive)}
        ${route("M535 200V287Q535 303 551 303H738","M738 337H697Q684 337 684 350V386Q684 399 671 399H646",bufferActive)}
        <circle cx="646" cy="399" r="5" fill="#5fc7ee"/>
        ${route("M821 303H939Q950 303 955 313L965 330H976","M953 337H821",floorActive)}
        ${image("unit",48,167)}
        <g transform="translate(97 222)"><g class="${number("fan")>0?"fan":""}">${[0,90,180,270].map(a=>`<use href="#blade" transform="rotate(${a})"/>`).join("")}<circle r="5" fill="#7f9cab" stroke="#c4dce4"/></g></g>
        ${text(130,147,"WPL 16S Trend","name")}${text(130,288,`${value(number("frequency"),"Hz",0)} · Lüfter ${value(number("fan"),"%",0)}`,"value")}
        ${text(130,313,`Vorlauf ${temp("feed")}`,"info hot-hint")}${text(130,333,`Rücklauf Anlage ${temp("return")}`,"info cold-hint")}
        ${relayLine(130,359,"Rohrbegleitheizung",traceState)}
        <g><title>Vorläufig · CAN 500 / 07F2</title><g class="${read("defrost")==="on"?"thawActive":""}" transform="translate(130 83)" opacity="${read("defrost")==="on"?1:0}"><circle r="19" fill="#115675" stroke="#77ddff"/><path d="M0 -13V13M-11 -6.5L11 6.5M-11 6.5L11 -6.5 M-4 -10L0 -6L4 -10 M-4 10L0 6L4 10" fill="none" stroke="#d7faff" stroke-width="2" stroke-linecap="round"/></g>${relayLine(130,120,"Abtauen · vorläufig",read("defrost"))}${text(130,385,"Reststillstand · "+(number("rest")===null?"–":Math.floor(number("rest")/60)+" min "+String(number("rest")%60).padStart(2,"0")+" s"),"info")}</g>
        ${pump(309,200,bufferState,"Ladepumpe")}
        ${text(309,163,"Ladepumpe","name")}${pumpInfo(309,247,bufferState)}
        <g transform="translate(419 200)"><title>Elektrische Zusatzheizung · vorläufig</title>
          <rect x="-34" y="-19" width="68" height="38" rx="9" fill="#192d3a" stroke="${nhzActive?'#ffa461':'#7295aa'}"/>
          <path class="${nhzActive?'thawActive':''}" d="M-34 0H-24q4 0 4-6v-2a5 5 0 0 1 10 0V8a5 5 0 0 0 10 0V-8a5 5 0 0 1 10 0V8a5 5 0 0 0 10 0V4q0-4 4-4H34" stroke="${nhzActive?'#ff8b38':'#a0baca'}" stroke-width="3" fill="none"/>
        </g>
        ${text(419,142,"NHZ","name")}${text(419,163,"Zusatzheizung","info")}
        ${text(419,247,nhzActive?([1,2,3].includes(nhzStage)?"Stufe "+nhzStage:"Ein"):relayValue(read("nhzCommand")),nhzActive?"info hot-hint":"info")}
        ${text(416,294,value(number("flow"),"l/min",2)+"  ·  "+value(number("pressure"),"bar",2),"value")}
        ${text(416,320,"NHZ · "+nhzLabel,"info")}
        ${text(416,344,"CAN-Zähler "+value(number("nhzHours"),"h",0),"info")}
        <g transform="translate(535 200)"><title>Ventil</title>
          <circle r="23" fill="#122d42" stroke="${angle?'#78dfcc':'#e9b86c'}" stroke-width="2"/>
          <path d="M-23 0H0" stroke="#ffac74" stroke-width="5"/>
          ${angle?`<g transform="rotate(${angle})">${animate?`<animateTransform attributeName="transform" type="rotate" from="${previous}" to="${angle}" dur=".65s" fill="freeze"/>`:""}<path d="M0 0H20" stroke="#ffac74" stroke-width="5"/><path d="M7 -7L19 0L7 7Z" fill="#fff1d2"/></g>`:text(6,5,"?","name")}
          <circle r="4" fill="#f3f6fa"/>
        </g>
        ${text(502,163,"Ventil","name")}
        ${text(405,102,way,"info")}
        ${relayLine(650,61,"WW-Signal",hotState)}
        ${image("tank-shell",733,47)}${text(783,35,"Warmwasserspeicher","name")}
        <path d="M733 85h70q5 0 5 5t-5 5h-39q-5 0-5 5t5 5h37q5 0 5 5t-5 5h-52q-5 0-5 5v4h-11" fill="none" stroke="#f79a68" stroke-width="3" stroke-linecap="round"/>
        ${text(783,173,temp("hot"),"value")}${text(783,194,`Soll ${temp("hotTarget")}`)}
        ${image("tank-shell",733,269)}<path d="M757 304h53v29h-53z" fill="#ce7958" opacity=".43"/><path d="M757 333h53v16q-26 12-53 0z" fill="#59a6ce" opacity=".65"/>
        ${text(783,250,"Heizpuffer","name")}${text(783,395,temp("buffer"),"value")}${text(783,415,`Soll ${temp("bufferTarget")}`)}
        ${pump(887,303,floorState,"Heizkreispumpe")}${text(887,268,"Heizkreispumpe","name")}${pumpInfo(887,361,floorState)}
        <g aria-label="Trinkwarmwasser und Zirkulationsrücklauf">
          ${pipe("M824 85H1069Q1085 85 1085 101", "#f7bf69",false,4,.93)}
          ${pipe("M1085 101V119Q1085 135 1069 135H824", "#58cbbc",false,4,.88)}
          ${pipe("M974 85V63", "#f7bf69",false,4,.93)}
          <circle cx="974" cy="85" r="4.5" fill="#ffd697"/>
          <g transform="translate(974 63)" role="img" aria-label="Wasserhahn">
            <path d="M0 0v-9q0-6 6-6h21q8 0 8 8v4M8-15v-8m-8 0h16" fill="none" stroke="var(--secondary-text-color)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M30-3h10" stroke="var(--secondary-text-color)" stroke-width="3" stroke-linecap="round"/>
          </g>
          ${text(991,29,"Warmwasser-Zapfstelle","name")}
          ${text(894,76,"Warmwasser","info")}
          <g transform="translate(959 135)">
            <circle r="15" fill="#132e39" stroke="#6daaa9" stroke-width="2"/>
            <path d="m5-5-10 5 10 5z" fill="#b8e0dc"/>
          </g>
          ${text(962,168,"Zirkulationspumpe · Zeitschaltuhr","info")}
          ${relayLine(962,190,"WPM-Zirkulationsausgang",circulationState)}
        </g>
        ${image("floor",945,286)}${text(1030,261,"Fußbodenheizung","name")}
        ${text(1030,375,`Vorlauf ${temp("floor")}`,"info hot-hint")}${text(1030,397,`Raum ${temp("room")}`)}
      </svg>`, "water")+graphicScope(`<svg class="portrait" viewBox="0 0 550 805" role="img" aria-label="WPL 16S, HM Trend, Heizpuffer, Warmwasser und Fußbodenheizung">
 ${artwork}<rect width="550" height="805" fill="url(#grid)"/>
 <rect x="61" y="185" width="424" height="207" rx="18" fill="#498fa8" fill-opacity=".09" stroke="#59899e" stroke-width="1.5"/>
 ${pipe("M190 78H213Q225 78 225 90V155Q225 167 213 167H51Q39 167 39 179V273Q39 285 51 285H416",hotColor,primaryActive)}
 ${pipe("M18 550V158Q18 146 30 146H197Q207 146 207 136V129Q207 119 197 119H190",coldColor,primaryActive)}
 ${route("M416 285V229Q416 217 428 217H508Q520 217 520 229V428Q520 440 508 440H267Q255 440 255 452V498Q255 510 267 510H332","M332 549H267Q255 549 255 561V602Q255 614 243 614H30Q18 614 18 602V550",hotActive)}
 ${route("M416 285V401Q416 413 404 413H64Q52 413 52 425V498Q52 510 64 510H110","M110 550H18",bufferActive)}
 <circle cx="18" cy="550" r="5" fill="#54bce0"/>
 ${route("M190 510H207Q219 510 219 522V606M219 622V667Q219 679 231 679H359","M350 697H210Q198 697 198 685V622M198 606V558Q198 550 190 550",floorActive)}
 <g transform="translate(-24 -122)">${image("unit",48,167)}
        <g transform="translate(97 222)"><g class="${number("fan")>0?"fan":""}">${[0,90,180,270].map(a=>`<use href="#blade" transform="rotate(${a})"/>`).join("")}<circle r="5" fill="#7f9cab" stroke="#c4dce4"/></g></g>
        </g>
 ${text(107,31,"WPL 16S Trend","name")}
 ${text(380,32,value(number("frequency"),"Hz",0)+" · Lüfter "+value(number("fan"),"%",0),"value")}
 ${text(380,58,"Vorlauf "+temp("feed")+" · Rücklauf "+temp("return"))}
 ${relayLine(380,82,"Rohrbegleitheizung",traceState)}
 <g class="${read("defrost")==="on"?"thawActive":""}">${relayLine(380,106,"Abtauen",read("defrost"))}</g>
 ${text(380,130,"Reststillstand · "+(number("rest")===null?"–":Math.floor(number("rest")/60)+" min "+String(number("rest")%60).padStart(2,"0")+" s"))}
 ${text(239,217,"HM Trend · Hydraulikmodul","value")}
 ${text(132,254,"Ladepumpe","name")}${pump(132,285,bufferState,"Ladepumpe")}${pumpInfo(132,332,bufferState)}
 ${text(262,254,"NHZ","name")}<g transform="translate(262 285)"><title>Elektrische Zusatzheizung · vorläufig</title>
          <rect x="-34" y="-19" width="68" height="38" rx="9" fill="#192d3a" stroke="${nhzActive?'#ffa461':'#7295aa'}"/>
          <path class="${nhzActive?'thawActive':''}" d="M-34 0H-24q4 0 4-6v-2a5 5 0 0 1 10 0V8a5 5 0 0 0 10 0V-8a5 5 0 0 1 10 0V8a5 5 0 0 0 10 0V4q0-4 4-4H34" stroke="${nhzActive?'#ff8b38':'#a0baca'}" stroke-width="3" fill="none"/>
        </g>
        
 ${text(262,332,nhzActive?(nhzStage>0?"Stufe "+nhzStage:"Ein"):relayValue(read("nhzCommand")))}
 ${text(364,254,"Ventil","name")}<g transform="translate(416 285)"><title>Ventil</title>
          <circle r="23" fill="#122d42" stroke="${angle?'#78dfcc':'#e9b86c'}" stroke-width="2"/>
          <path d="M-23 0H0" stroke="#ffac74" stroke-width="5"/>
          ${angle?`<g transform="rotate(${angle})">${animate?`<animateTransform attributeName="transform" type="rotate" from="${previous}" to="${angle}" dur=".65s" fill="freeze"/>`:""}<path d="M0 0H20" stroke="#ffac74" stroke-width="5"/><path d="M7 -7L19 0L7 7Z" fill="#fff1d2"/></g>`:text(6,5,"?","name")}
          <circle r="4" fill="#f3f6fa"/>
        </g>
        
 ${text(352,332,way)}
 ${text(235,370,value(number("flow"),"l/min",2)+"  ·  "+value(number("pressure"),"bar",2),"value")}
 ${text(150,466,"Heizpuffer","name")}<g transform="translate(-633 206)">${image("tank-shell",733,269)}<path d="M757 304h53v29h-53z" fill="#ce7958" opacity=".43"/><path d="M757 333h53v16q-26 12-53 0z" fill="#59a6ce" opacity=".65"/>
        </g>
 ${text(114,602,temp("buffer")+" / "+temp("bufferTarget"),"info")}
 ${text(375,466,"Warmwasser","name")}${image("tank-shell",325,472)}
 <g transform="translate(-401 425)"><path d="M733 85h70q5 0 5 5t-5 5h-39q-5 0-5 5t5 5h37q5 0 5 5t-5 5h-52q-5 0-5 5v4h-11" fill="none" stroke="#f79a68" stroke-width="3" stroke-linecap="round"/>
        </g>
 ${text(375,602,temp("hot")+" / "+temp("hotTarget"),"info")}
 ${pipe("M416 510H502V496","#f6bd64",false,4,.9)}
 <path d="M502 496v-8h22v8m-11-8v-7m-6 0h12" fill="none" stroke="#7899a9" stroke-width="4"/>
 ${pipe("M502 510V549H416","#4fbeb7",false,4,.9)}
 <circle cx="462" cy="549" r="13" fill="#16394a" stroke="#5aaea7"/><path d="M466 543l-10 6 10 6z" fill="#b9ece7"/>
 ${relayLine(381,627,"WW-Signal",hotState)}
 ${pump(275,679,floorState,"Heizkreispumpe")}${pumpInfo(275,651,floorState)}
 ${image("floor",339,641)}${text(98,682,"Fußbodenheizung","name")}
 ${text(275,733,"Vorlauf "+temp("floor")+"  ·  Raum "+temp("room"),"name")}
 ${text(275,761,"Speicherwerte · Ist / Soll   ·   Ventil nach FE1D","info")}
 ${text(275,788,"NHZ "+value(number("nhzHours"),"h",0)+" · Zirkulationsausgang "+relayValue(circulationState))}
 </svg>`, "waterMobile");
      this.snapshot = snapshot;
    }
  }
  if (!customElements.get("panorama-flussschema")) customElements.define("panorama-flussschema",WplFlussschema);
})();
;
(function () {
  const number = value => (typeof value === "number" || (typeof value === "string" && value.trim())) && Number.isFinite(Number(value)) ? Number(value) : null;
  const energy = value => {
    const n = number(value);
    return n !== null && n >= 0 ? n : null;
  };
  const median = values => {
    const sorted = [...values].sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    if (!sorted.length) return null;
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  };
  const shift = (day, offset) => new Date(Date.parse(day + "T00:00:00Z") + offset * 86400000).toISOString().slice(0, 10);
  const total = row => row.heat === null || row.water === null ? null : row.heat + row.water;
  const degreeDays = temp => Math.max(0, 15 - temp);
  const fmt = (value, digits = 1) => value === null ? "–" : value.toLocaleString("de-DE", {minimumFractionDigits: digits, maximumFractionDigits: digits});
  const euro = value => value === null ? "–" : fmt(value, 2) + " €";
  const dateLabel = day => day.slice(8) + "." + day.slice(5, 7) + ".";
  const weekday = day => new Intl.DateTimeFormat("de-DE", {weekday:"short",timeZone:"UTC"}).format(new Date(day + "T12:00:00Z"));

  class WplStrombilanz extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:"open"});
      this.shadowRoot.addEventListener("click", event => {
        const button=event.target.closest("button[data-day],button[data-step]");
        if(button){
          const section=button.closest("section"), key=section.dataset.series;
          const rows=this.data[key];
          const idx=button.dataset.day!==undefined?Number(button.dataset.day):rows.findIndex(r=>r.day===this.picked[key])+Number(button.dataset.step);
          if(!rows[idx])return;
          this.picked[key]=rows[idx].day;
          section.querySelectorAll("[data-day]").forEach((el,i)=>el.setAttribute("aria-pressed",String(i===idx)));
          section.querySelector(".dayInfo").innerHTML=this.describe(rows[idx],key==="forecast");
          section.querySelectorAll("[data-step]").forEach(el=>el.disabled=!rows[idx+Number(el.dataset.step)]);
          return;
        }
        if (event.target.closest("button[data-refresh]")) void this.refresh();
      });
    }

    setConfig(config) {
      this.config = config;
      this.refreshAt = 0;
      this.render();
    }

    set hass(value) {
      this._hass = value;
      if (this.config && Date.now() >= this.refreshAt) void this.refresh();
    }

    getCardSize() { return 12; }

    async refresh() {
      if (this.loading || !this._hass) return;
      this.loading = true;
      this.refreshAt = Date.now() + 900000;
      this.render();
      const hass = this._hass;
      const {heating, hot_water, outdoor, weather} = this.config;
      const dayFormat = new Intl.DateTimeFormat("sv-SE", {timeZone:hass.config.time_zone, year:"numeric", month:"2-digit", day:"2-digit"});
      const localDay = timestamp => dayFormat.format(new Date(timestamp));
      const weatherDay = timestamp => /^\d{4}-\d{2}-\d{2}$/.test(timestamp) ? timestamp : localDay(timestamp);
      const today = localDay(Date.now());
      try {
        const [stats, prefs, weatherResult] = await Promise.allSettled([
          hass.callWS({type:"recorder/statistics_during_period",start_time:shift(today,-30)+"T00:00:00Z",end_time:new Date().toISOString(),statistic_ids:[heating,hot_water,outdoor],period:"day",types:["change","mean"]}),
          hass.callWS({type:"energy/get_prefs"}),
          hass.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:"daily"},target:{entity_id:weather},return_response:true}),
        ]);
        if (stats.status !== "fulfilled") throw stats.reason;
        const lookup = (id, field, parse) => new Map((stats.value[id] || []).map(entry => [localDay(entry.start), parse(entry[field])]));
        const heat = lookup(heating, "change", energy);
        const water = lookup(hot_water, "change", energy);
        const temperatures = lookup(outdoor, "mean", number);
        const history = Array.from({length:28}, (_, i) => {
          const day = shift(today,i-28);
          return {day, heat:heat.get(day) ?? null, water:water.get(day) ?? null, temp:temperatures.get(day) ?? null};
        });
        const samples = history.filter(row => row.heat !== null && row.temp !== null);
        const slopes = [];
        for (const [i, a] of samples.entries()) {
          for (const b of samples.slice(i + 1)) {
            const difference = degreeDays(b.temp) - degreeDays(a.temp);
            if (Math.abs(difference) >= 1) slopes.push((b.heat - a.heat) / difference);
          }
        }
        const slope = samples.length >= 7 && slopes.length >= 6 ? Math.max(0, median(slopes)) : null;
        const intercept = slope === null ? null : median(samples.map(row => row.heat - slope * degreeDays(row.temp)));
        const recent = history.slice(-14);
        const heatBaseline = median(recent.slice(-7).map(row => row.heat).filter(value => value !== null));
        const waterBaseline = median(recent.map(row => row.water).filter(value => value !== null));
        const tariff = readTariff(hass, prefs.value);
        const response = weatherResult.value?.response ?? weatherResult.value?.service_response ?? weatherResult.value;
        const dailyWeather = new Map((response?.[weather]?.forecast || [])
          .filter(day => day.datetime && Number.isFinite(Date.parse(day.datetime)))
          .map(day => [weatherDay(day.datetime), day]));
        const forecast = Array.from({length:7}, (_, i) => {
          const day = shift(today,i+1);
          const weatherDayData = dailyWeather.get(day);
          const low = number(weatherDayData?.templow);
          const high = number(weatherDayData?.temperature);
          const rawTemp = low === null || high === null ? null : (low + high) / 2;
          const temp = rawTemp !== null && hass.states[weather]?.attributes.temperature_unit === "°F" ? (rawTemp - 32) / 1.8 : rawTemp;
          const modeled = temp !== null && slope !== null;
          return {day, heat:modeled ? Math.max(0, intercept + slope * degreeDays(temp)) : heatBaseline, water:waterBaseline, temp, modeled};
        });
        this.data = {history:recent,forecast,tariff};
        this.error = false;
      } catch (error) {
        this.error = true;
        this.refreshAt = Date.now() + 60000;
        console.warn("WPL Strombilanz konnte nicht aktualisiert werden", error);
      } finally {
        this.loading = false;
        this.render();
      }
    }

    render() {
      const style = `<style>
        :host{display:block;color:var(--primary-text-color);font-family:var(--primary-font-family,sans-serif);font-variant-numeric:tabular-nums}
        *{box-sizing:border-box}ha-card{display:block;background:var(--ha-card-background,var(--card-background-color));color:var(--primary-text-color);border:1px solid var(--divider-color);border-radius:16px;padding:clamp(14px,2.5vw,28px)}
        header,.section-title,.totals,.legend{display:flex;align-items:center;gap:12px}.section-title,header{justify-content:space-between;flex-wrap:wrap}
        h2,h3,p{margin:0}h2{font-size:clamp(23px,3vw,31px);line-height:1.15}h3{font-size:18px}p{line-height:1.5}.muted,small{color:var(--secondary-text-color)}
        button{border:1px solid var(--divider-color);background:color-mix(in srgb,var(--primary-color) 7%,var(--card-background-color));color:var(--primary-text-color);border-radius:8px;padding:8px 11px;cursor:pointer;font:inherit}button:disabled{opacity:.65}
        .legend{align-items:baseline;flex-wrap:wrap;margin-top:15px;color:var(--secondary-text-color);font-size:13px}.dot{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px}.heat{background:#f3a35d}.water{background:#54cadd}
        section{margin-top:20px;background:color-mix(in srgb,var(--primary-color) 7%,var(--card-background-color));border:1px solid var(--divider-color);border-radius:12px;padding:clamp(12px,2vw,20px)}.totals{flex-wrap:wrap;margin:12px 0;gap:9px}
        .metric{flex:1 1 110px;background:color-mix(in srgb,var(--primary-color) 7%,var(--card-background-color));border-radius:8px;padding:9px 11px}.metric strong{display:block;font-size:17px;white-space:nowrap;margin-top:3px}.metric small{display:block;font-size:12px}
        .scroll{overflow-x:auto}section{container-type:inline-size}
        .caption{display:flex;justify-content:space-between;align-items:center;margin-top:20px;font-size:12px;gap:6px;color:var(--secondary-text-color)}
        .plot{position:relative;margin:26px 0 12px 30px;height:200px;display:grid;grid-template-columns:repeat(var(--count),1fr)}
        .tick{position:absolute;width:100%;border-top:1px solid var(--divider-color);pointer-events:none}
        .tick span{position:absolute;right:calc(100% + 6px);transform:translateY(-55%);font-size:11px;color:var(--secondary-text-color)}
        .bar{position:relative;display:flex;align-items:center;flex-direction:column;justify-content:end;height:200px;min-width:0;background:none;border:0;padding:0;border-radius:6px;color:inherit}
        .bar[aria-pressed=true],.bar:hover{background:color-mix(in srgb,var(--primary-color) 12%,transparent)}
        .bar:focus-visible,.step:focus-visible{outline:2px solid var(--primary-color)}
        .track{height:170px;width:68%;max-width:48px;display:flex;flex-direction:column-reverse;justify-content:flex-start;position:relative;border-radius:4px 4px 0 0}
        .track i{display:block;width:100%}.track .water{border-radius:4px 4px 0 0}
        .track b{position:absolute;bottom:calc(var(--h) + 4px);left:50%;transform:translateX(-50%);font-size:12px;font-weight:600;white-space:nowrap}
        .axis{font-size:11px;line-height:28px;height:30px;border-bottom:3px solid transparent;white-space:nowrap}
        .bar[aria-pressed=true] .axis{font-weight:bold;border-color:var(--primary-color)}
        .bar[aria-pressed=true] .track{filter:saturate(1.35)}
        .projected .track i{opacity:.83;background-image:repeating-linear-gradient(135deg,transparent 0 5px,#ffffff40 5px 7px)}
        .missing .track{background:repeating-linear-gradient(135deg,transparent 0 7px,var(--divider-color) 7px 9px)}
        .inspect{display:flex;align-items:center;gap:8px;border:1px solid var(--divider-color);background:var(--card-background-color);border-radius:11px;padding:12px 8px}
        .step{padding:0;width:34px;height:42px;font-size:24px;flex-shrink:0}.step:disabled{opacity:.32;cursor:default}
        .dayInfo{flex:1;min-width:0}.dayInfo strong{font-size:15px}.parts{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px}
        .parts small,.parts b{display:block;white-space:nowrap}.parts small{font-size:12px}.parts b{font-size:15px;margin-top:3px}
        .extra{font-size:12px;color:var(--secondary-text-color);margin-top:5px}
        @container(max-width:670px){.past .track b,.past .month{display:none}.parts{grid-template-columns:1fr 1fr}.axis{font-size:10px}.inspect{gap:5px;padding:10px 5px}}
        @container(max-width:365px){.month,.track b{display:none}.parts small{font-size:10px}.parts b,.dayInfo strong{font-size:13px}.step{width:26px}.plot{margin-left:21px}.caption{font-size:11px}.track{width:76%}}
        details{margin-top:10px}summary{cursor:pointer;color:color-mix(in srgb,#83dfec 43%,var(--primary-text-color));font-weight:600;padding:5px 0}table{border-collapse:collapse;width:100%;min-width:510px;font-size:13px;margin-top:4px}th,td{text-align:right;padding:7px 6px;border-bottom:1px solid var(--divider-color);white-space:nowrap}th:first-child,td:first-child{text-align:left}th{color:var(--primary-text-color);font-weight:600}.method{margin-top:14px;font-size:12px}
      </style>`;
      if (!this.data) {
        const message = this.error ? "Verbrauchsdaten konnten nicht abgerufen werden." : "Verbrauch, Stromtarif und Wetter werden geladen …";
        this.shadowRoot.innerHTML = style + `<ha-card><header><h2>Strombilanz</h2><button data-refresh ${this.loading ? "disabled" : ""}>Aktualisieren</button></header><p class="muted" role="status">${message}</p></ha-card>`;
        return;
      }
      const {history, forecast, tariff} = this.data;
      const maximum = Math.max(1, ...[...history,...forecast].map(row => (row.heat ?? 0) + (row.water ?? 0)));
      const step=[1,2,3,4,5,6,8,10,12,15,20,25,30,40,50].find(v=>v*4>=maximum)??Math.ceil(maximum/4);
      const ceiling=4*step;
      this.picked??={};
      const cost = kwh => tariff === null || kwh === null ? null : kwh * tariff;
      const amount = (rows, getValue) => {
        const known = rows.map(getValue).filter(value => value !== null);
        return {value:known.length ? known.reduce((a,b) => a+b,0) : null, count:known.length};
      };
      const content = (title, rows, projected) => {
        const metrics = [
          ["Heizen",amount(rows,row => row.heat),value => fmt(value) + (value === null ? "" : " kWh")],
          ["Warmwasser",amount(rows,row => row.water),value => fmt(value) + (value === null ? "" : " kWh")],
          ["Gesamt",amount(rows,total),value => fmt(value) + (value === null ? "" : " kWh")],
          ["Stromkosten",amount(rows,total),value => euro(cost(value))],
        ].map(([label,{value,count},format]) => `<div class="metric"><small>${label}</small><strong>${format(value)}</strong>${count !== rows.length ? `<small>${count} von ${rows.length} Tagen</small>` : ""}</div>`).join("");
        const key=projected?"forecast":"history";
        let selected=rows.findIndex(row=>row.day===this.picked[key]);
        if(selected<0)selected=projected?0:rows.length-1;
        this.picked[key]=rows[selected].day;
        const kwh=n=>n===null?"–":fmt(n,2)+" kWh";
        const full=day=>new Date(day+"T12:00:00Z").toLocaleDateString("de-DE",{timeZone:"UTC",weekday:"short",day:"numeric",month:"long"});
        this.describe=(r,forecast)=>`<strong>${forecast?"Prognose · ":""}${full(r.day)}</strong>
          <div class="parts"><div><small><i class="dot heat"></i>Heizen</small><b>${kwh(r.heat)}</b></div><div><small><i class="dot water"></i>Warmwasser</small><b>${kwh(r.water)}</b></div><div><small>Gesamt</small><b>${kwh(total(r))}</b></div><div><small>Stromkosten</small><b>${euro(cost(total(r)))}</b></div></div>
          <div class="extra">${[total(r)===null?"Daten unvollständig":"",r.temp===null?"":"Außen Ø "+fmt(r.temp)+" °C",forecast?(r.modeled?"Wettermodell":"Verbrauchstrend"):""].filter(Boolean).join(" · ")}</div>`;
        const bars=rows.map((r,i)=>{
          const sum=total(r), label=full(r.day)+" · "+(sum===null?"Daten unvollständig":kwh(sum)+" · "+euro(cost(sum)))+" · Heizen "+kwh(r.heat)+" · Warmwasser "+kwh(r.water);
          return `<button class="bar ${sum===null?"missing":""}" data-day="${i}" aria-pressed="${selected===i}" aria-label="${label}" title="${label}"><span class="track" style="--h:${100*(sum??0)/ceiling}%"><i class="heat" style="height:${sum===null?0:100*r.heat/ceiling}%"></i><i class="water" style="height:${sum===null?0:100*r.water/ceiling}%"></i><b>${fmt(sum)}</b></span><span class="axis">${r.day.slice(8)}<span class="month">.${r.day.slice(5,7)}.</span></span></button>`;
        }).join("");
        const lines=Array.from({length:5},(_,i)=>`<div class="tick" style="bottom:${30+i*42.5}px"><span>${i*step}</span></div>`).join("");
        const chart=`<div class="caption"><b>kWh pro Tag</b><span>Balken für Tagesdetails auswählen</span></div>
        <div class="plot ${projected?"projected":"past"}" style="--count:${rows.length}">${lines}${bars}</div>
        <div class="inspect"><button class="step" data-step="-1" aria-label="Vorheriger Tag" ${selected===0?"disabled":""}>‹</button><div class="dayInfo" aria-live="polite" aria-atomic="true">${this.describe(rows[selected],projected)}</div><button class="step" data-step="1" aria-label="Nächster Tag" ${selected===rows.length-1?"disabled":""}>›</button></div>`;
        const cells = rows.map(row => `<tr><td>${weekday(row.day)} ${dateLabel(row.day)}</td><td>${fmt(row.heat)}</td><td>${fmt(row.water)}</td><td>${fmt(total(row))}</td><td>${euro(cost(total(row)))}</td>${projected ? `<td>${fmt(row.temp)}${row.temp === null ? "" : " °C"}</td><td>${row.modeled ? "Wettermodell" : "Verbrauchstrend"}</td>` : ""}</tr>`).join("");
        const modeledDays = rows.filter(row => row.modeled).length;
        const subtitle = projected ? `${modeledDays} mit Wettermodell · ${rows.length-modeledDays} mit Verbrauchstrend` : `${dateLabel(rows[0].day)} – ${dateLabel(rows.at(-1).day)}`;
        return `<section data-series="${key}"><div class="section-title"><h3>${title}</h3><small>${subtitle}</small></div><div class="totals">${metrics}</div>${chart}<details ${projected ? "open" : ""}><summary>Tageswerte</summary><div class="scroll"><table><thead><tr><th>Tag</th><th>Heizen (kWh)</th><th>Warmwasser (kWh)</th><th>Gesamt (kWh)</th><th>Kosten</th>${projected ? "<th>Außen Ø</th><th>Grundlage Heizen</th>" : ""}</tr></thead><tbody>${cells}</tbody></table></div></details></section>`;
      };
      const price = tariff === null ? "Netzstromtarif nicht verfügbar" : `Netzstromtarif ${fmt(tariff * 100, 1)} ct/kWh`;
      const open = [...this.shadowRoot.querySelectorAll("details")].map(item => item.open);
      this.shadowRoot.innerHTML = style + `<ha-card><header><div><h2>Strombilanz Wärmepumpe</h2><p class="muted">${price}</p></div><button data-refresh ${this.loading ? "disabled" : ""}>${this.loading ? "Lädt …" : "Aktualisieren"}</button></header>${this.error ? '<p class="muted" role="status">Aktualisierung fehlgeschlagen. Angezeigt werden die zuletzt geladenen Daten.</p>' : ""}<div class="legend"><span><i class="dot heat"></i>Heizen</span><span><i class="dot water"></i>Warmwasser</span><span>Graue Schraffur bei Datenlücken</span></div>${content("Verbrauch · letzte 14 volle Tage",history,false)}${content("Prognose · nächste 7 Tage",forecast,true)}<p class="muted method">Das Heizmodell nutzt bis zu 28 Tage Verbrauch und Außentemperatur. Für den Verbrauchstrend gilt der Median der letzten 7 Tage für Heizen und der letzten 14 Tage für Warmwasser. Kosten sind mit dem aktuell hinterlegten Tarif berechnet, ohne PV-, Speicherzuordnung und Grundpreis.</p></ha-card>`;
      this.shadowRoot.querySelectorAll("details").forEach((item, i) => {if (open[i] !== undefined) item.open = open[i];});
    }
  }

  if (!customElements.get("panorama-strombilanz")) customElements.define("panorama-strombilanz", WplStrombilanz);

  const display = (value, unit, digits = 1) => value === null ? "–" : `${fmt(value,digits)} ${unit}`.trim();
  const baseStyle = `<style>
    :host{display:block;color:var(--primary-text-color);font:inherit;font-variant-numeric:tabular-nums}
    *{box-sizing:border-box} ha-card{display:block;background:var(--ha-card-background,var(--card-background-color));color:var(--primary-text-color);border:1px solid var(--divider-color);border-radius:16px;padding:clamp(14px,2vw,23px)}
    h2,p{margin:0} h2{font-size:20px;line-height:1.2} small,p{color:var(--secondary-text-color);line-height:1.45}
    header{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:16px}
    .metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,144px),1fr));gap:8px}
    .metric{background:color-mix(in srgb,var(--primary-color) 7%,var(--card-background-color));border-radius:10px;padding:12px;min-width:0}.metric strong{display:block;font-size:clamp(17px,2vw,27px);margin:4px 0}
    button{font:inherit;font-size:12px;color:var(--primary-text-color);background:color-mix(in srgb,var(--primary-color) 7%,var(--card-background-color));padding:6px 9px;border:1px solid var(--divider-color);border-radius:8px;cursor:pointer}
    button[aria-pressed=true]{background:color-mix(in srgb,var(--primary-color) 28%,var(--card-background-color));border-color:#79d7df;color:var(--primary-text-color)} .range{display:flex;gap:5px;flex-wrap:wrap}
    .note{margin-top:12px;font-size:12px}.cyan{color:color-mix(in srgb,#84dae7 43%,var(--primary-text-color))}
  </style>`;

  function readTariff(hass, prefs) {
    const grid = prefs?.energy_sources?.filter(source => source.type === "grid")
      .find(source => source.entity_energy_price || number(source.number_energy_price) !== null);
    if (!grid?.entity_energy_price) return energy(grid?.number_energy_price);
    return energy(hass.states[grid.entity_energy_price]?.state);
  }

  // Two cards in the schema use one request when they mount together.
  let cachedPrefs;
  let prefsTime = 0;
  function getPrefs(hass) {
    if (!cachedPrefs || Date.now() - prefsTime > 900000) {
      prefsTime = Date.now();
      cachedPrefs = hass.callWS({type:"energy/get_prefs"}).catch(() => {
        prefsTime = Date.now() - 840000;
        return null;
      });
    }
    return cachedPrefs;
  }

  class WplTageswert extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:"open"});
      this.shadowRoot.addEventListener("click", event => {
        const link = event.target.closest("a");
        if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        history.pushState(null, "", link.pathname);
        window.dispatchEvent(new CustomEvent("location-changed", {detail:{replace:false}}));
      });
    }

    setConfig(config) { this.config = config; }
    getCardSize() { return 1; }

    set hass(hass) {
      if (!this.config) return;
      this._hass = hass;
      this.render();
      if (this.config.mode !== "energy" && Date.now() >= (this.nextFetch || 0)) {
        this.nextFetch = Date.now() + 60000;
        getPrefs(hass).then(prefs => {
          this.prefs = prefs;
          this.render();
        });
      }
    }

    render() {
      const {mode, heating, hot_water, freshness} = this.config;
      const hass = this._hass;
      const tariff = readTariff(hass, this.prefs);
      const heat = energy(hass.states[heating]?.state);
      const water = energy(hass.states[hot_water]?.state);
      const complete = heat !== null && water !== null;
      const fresh = hass.states[freshness]?.state === "on";
      const combined = complete ? heat + water : null;
      const label = mode === "cost" ? "Stromkosten heute" : "Tagesverbrauch";
      const value = mode === "cost"
        ? euro(combined !== null && tariff !== null ? combined * tariff : null)
        : display(combined,"kWh",1);
      const split = complete ? `Heizen ${fmt(heat)} kWh · WW ${fmt(water)} kWh` : "Verbrauchsdaten fehlen";
      const details = mode === "cost"
        ? (tariff === null ? "Stromtarif nicht verfügbar" : `Heizen + Warmwasser · ${fmt(tariff * 100)} ct/kWh`)
        : split;
      const oldData = mode !== "tariff" && complete && !fresh;
      const note = oldData ? "Letzter verfügbarer Zählerstand. " + details : details;
      const html = mode === "tariff"
        ? `${baseStyle}<ha-card><header><h2>Stromtarif</h2></header><div class="metric"><small>Netzstrom laut Home Assistant</small><strong class="cyan">${display(tariff === null ? null : tariff * 100,"ct/kWh")}</strong></div><p class="note">Die Wärmepumpe wird zum aktuellen Netzstromtarif bewertet. PV, Speicherbeitrag und Grundpreis gehen nicht in die Rechnung ein.</p></ha-card>`
        : `<style>:host{display:block;color:var(--primary-text-color)}a{box-sizing:border-box;min-height:56px;height:100%;display:flex;align-items:center;gap:10px;padding:8px 12px;border:1px solid var(--divider-color);border-radius:16px;background:var(--ha-card-background,var(--card-background-color));color:inherit;text-decoration:none;font:inherit}a:focus-visible{outline:2px solid #81d5e7;outline-offset:-3px}ha-icon{color:${mode === "cost" ? "#81d5e7" : "#f3a35d"};flex:none;--mdc-icon-size:22px}.body{min-width:0;line-height:1.25}span{font-size:13px;display:block}strong{font-size:15px;font-variant-numeric:tabular-nums;white-space:nowrap}small{font-size:10px;margin-left:6px;color:color-mix(in srgb,#ff802d 62%,var(--primary-text-color))}</style><a href="/wp-panorama/strombilanz" aria-label="${label} ${value}. ${note}" title="${note}"><ha-icon icon="${mode === "cost" ? "mdi:currency-eur" : "mdi:counter"}"></ha-icon><div class="body"><span>${label}</span><strong>${value}</strong>${oldData ? "<small>älter</small>" : ""}</div></a>`;
      if (this.html !== html) this.shadowRoot.innerHTML = this.html = html;
    }
  }

  function statisticQuery(hass, ids, start, end, period, types) {
    return hass.callWS({type:"recorder/statistics_during_period",start_time:start.toISOString(),end_time:end.toISOString(),statistic_ids:ids,period,types});
  }

  class WplBetriebskennzahlen extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:"open"});
      this.days = 7;
      this.shadowRoot.addEventListener("click", event => {
        const button = event.target.closest("button[data-days]");
        if (button) {
          this.days = Number(button.dataset.days);
          void this.refresh();
        }
      });
    }
    setConfig(config) { this.config = config; }
    set hass(hass) {
      this._hass = hass;
      if (this.config && Date.now() >= (this.nextFetch || 0)) void this.refresh();
    }
    getCardSize() { return 3; }

    async refresh() {
      const days = this.days;
      const token = (this.token || 0) + 1;
      this.token = token;
      this.data = null;
      this.error = false;
      this.nextFetch = Date.now() + 600000;
      this.render();
      try {
        const {electric, thermal, starts} = this.config;
        // Completed hour buckets keep all five counters on the same time boundary.
        const hour = 3600000;
        const end = new Date(Math.floor(Date.now() / hour) * hour);
        const start = new Date(end.getTime() - days * 24 * hour);
        const result = await statisticQuery(this._hass,[...electric,...thermal,starts],new Date(+start-hour),end,"hour",["change","state"]);
        if (token !== this.token) return;
        const totals = ids => {
          const series = ids.map(id => (result[id] || []).filter(row => row.start >= +start && row.start < +end).map(row => energy(row.change)));
          if (series.some(samples => samples.length !== days * 24 || samples.includes(null))) return null;
          return series.flat().reduce((sum,n) => sum+n,0);
        };
        // Compare hourly counter readings, including the boundary immediately before the window.
        const readings = (result[starts] || []).filter(r => r.start >= +start-hour && r.start < +end);
        const valid = readings.length === days*24+1 && readings.every((r,i) => {
          const value = number(r.state);
          return r.start === +start+(i-1)*hour && Number.isSafeInteger(value) && value >= 0 &&
            (!i || (value >= number(readings[i-1].state) && value-number(readings[i-1].state) <= 60));
        });
        const count = valid ? number(readings[readings.length-1].state)-number(readings[0].state) : null;
        this.data = {used:totals(electric), heat:totals(thermal), starts:count,start,end};
      } catch (error) {
        if (token !== this.token) return;
        this.error = true;
        this.nextFetch = Date.now() + 60000;
        console.warn("WPL Betriebskennzahlen",error);
      }
      this.render();
    }

    render() {
      const {used,heat,starts,start,end} = this.data || {used:null,heat:null,starts:null};
      const ratio = used > 0 && heat !== null ? fmt(heat / used,2) : "–";
      const values = [["Stromverbrauch",display(used,"kWh")],["Wärmeertrag",display(heat,"kWh")],["Wärme / Strom",ratio],["Verdichterstarts",display(starts,"",0)]];
      const period = new Intl.DateTimeFormat("de-DE",{timeZone:this._hass.config.time_zone,day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"});
      const summary = this.error ? "Statistik derzeit nicht verfügbar." : start ? `${period.format(start)} – ${period.format(end)}` : "Zeitraum wird geladen …";
      this.shadowRoot.innerHTML = baseStyle + `<ha-card><header><div><h2>Betrieb im Zeitraum</h2><small aria-live="polite">${summary}</small></div><div class="range" aria-label="Zeitraum">${[[1,"24 Stunden"],[7,"7 Tage"],[30,"30 Tage"]].map(([n,label])=>`<button data-days="${n}" aria-pressed="${this.days===n}">${label}</button>`).join("")}</div></header><div class="metrics">${values.map(([label,value])=>`<div class="metric"><small>${label}</small><strong>${value}</strong></div>`).join("")}</div><p class="note">Erfasste Zählerzuwächse aus abgeschlossenen Stunden. Ein Strich kennzeichnet fehlende Statistikdaten. Wärme / Strom ist das Verhältnis der erfassten Zähler.</p></ha-card>`;
    }
  }

  class WplHeizkennlinie extends HTMLElement {
    constructor() { super(); this.attachShadow({mode:"open"}); }
    setConfig(config) { this.config = config; }
    getCardSize() { return 5; }
    set hass(hass) {
      this._hass = hass;
      if (this.config && Date.now() >= (this.nextFetch || 0)) void this.refresh();
      const latest = [this.config?.outdoor,this.config?.target,this.config?.slope].map(id => hass.states[id]?.state);
      if (latest.join("|") !== this.latest) {
        this.latest = latest.join("|");
        this.render();
      }
    }

    async refresh() {
      this.nextFetch = Date.now() + 1800000;
      this.render();
      try {
        const {outdoor,target} = this.config;
        const end = new Date();
        const result = await statisticQuery(this._hass,[outdoor,target],new Date(+end - 14*86400000),end,"hour",["mean"]);
        const targets = new Map((result[target] || []).map(row => [row.start,number(row.mean)]));
        const groups = new Map();
        for (const row of result[outdoor] || []) {
          const outside = number(row.mean);
          const setpoint = targets.get(row.start);
          if (outside === null || setpoint === null || setpoint === undefined) continue;
          const rounded = Math.round(outside);
          if (!groups.has(rounded)) groups.set(rounded,[]);
          groups.get(rounded).push(setpoint);
        }
        this.points = [...groups].filter(([,samples])=>samples.length>=3)
          .map(([outside,samples])=>[outside,median(samples)]).sort(([a],[b])=>a-b);
        this.error = false;
      } catch (error) {
        this.error = true;
        this.nextFetch = Date.now() + 60000;
        console.warn("WPL Heizkennlinie",error);
      }
      this.render();
    }

    render() {
      if (!this.config || !this._hass) return;
      const {outdoor,target,slope} = this.config;
      const state = id => number(this._hass.states[id]?.state);
      const live = [state(outdoor),state(target)];
      const points = this.points || [];
      const livePoint = live.every(value=>value!==null);
      const all = livePoint ? [...points,live] : points;
      let graph = '<p class="note">Für die Darstellung werden Messpunkte geladen …</p>';
      if (this.points || this.error) {
        graph = '<p class="note">Zu wenige aufgezeichnete Temperaturpaare für eine Kennlinie.</p>';
        if (this.error) graph = '<p class="note">Temperaturstatistik derzeit nicht verfügbar.</p>';
      }
      if (points.length >= 2) {
        const range = axis => {
          const values = all.map(point=>point[axis]);
          return [Math.floor(Math.min(...values))-1,Math.ceil(Math.max(...values))+1];
        };
        const [xmin,xmax] = range(0), [ymin,ymax] = range(1);
        const x = v => 44+438*(v-xmin)/(xmax-xmin);
        const y = v => 160-135*(v-ymin)/(ymax-ymin);
        const ticks = (lo,hi)=>Array.from({length:5},(_,i)=>lo+(hi-lo)*i/4);
        const horizontal = ticks(ymin,ymax).map(t=>`<path d="M44 ${y(t)}H482" stroke="#315263"/><text x="33" y="${y(t)+4}" text-anchor="end">${fmt(t,1)}</text>`).join("");
        const bottom = ticks(xmin,xmax).map(t=>`<text x="${x(t)}" y="179" text-anchor="middle">${fmt(t,1)}</text>`).join("");
        graph = `<svg viewBox="0 0 500 210" width="100%" role="img" aria-label="Beobachtete Rücklauf-Solltemperatur in Abhängigkeit von der Außentemperatur"><g fill="var(--secondary-text-color)" font-size="11">${horizontal}${bottom}<text x="44" y="13">Rücklauf-Soll · °C</text><text x="482" y="200" text-anchor="end">Außen · °C</text></g><polyline fill="none" stroke="#73dbe3" stroke-width="2" points="${points.map(([a,b])=>`${x(a)},${y(b)}`).join(" ")}"/>${points.map(([a,b])=>`<circle cx="${x(a)}" cy="${y(b)}" r="3" fill="#152a3b" stroke="#73dbe3" stroke-width="2"><title>Außen ${fmt(a)} °C · Rücklauf-Soll ${fmt(b)} °C</title></circle>`).join("")}${livePoint ? `<circle cx="${x(live[0])}" cy="${y(live[1])}" r="5" fill="#f3a35d"><title>Aktuell</title></circle>` : ""}</svg>`;
      }
      this.shadowRoot.innerHTML = baseStyle + `<ha-card><header><div><h2>Kennlinie der Fußbodenheizung</h2><small>Rücklauf-Soll nach Außentemperatur · letzte 14 Tage</small></div></header>${graph}<div class="metrics"><div class="metric"><small>Außen aktuell</small><strong>${display(live[0],"°C")}</strong></div><div class="metric"><small>Rücklauf-Soll aktuell</small><strong>${display(live[1],"°C")}</strong></div><div class="metric"><small>Heizkurvensteigung HK 1</small><strong>${state(slope) === null ? "–" : fmt(state(slope),2)}</strong></div></div><p class="note">Türkis zeigt den Median des aufgezeichneten Rücklauf-Solls pro Außentemperaturstufe. Orange markiert den aktuellen Betriebspunkt.</p></ha-card>`;
    }
  }

  for (const [tag, card] of [["panorama-tageswert",WplTageswert],["panorama-betriebskennzahlen",WplBetriebskennzahlen],["panorama-heizkennlinie",WplHeizkennlinie]]) {
    if (!customElements.get(tag)) customElements.define(tag,card);
  }

class PanoramaHome extends HTMLElement {
 setConfig(){if(this.shadowRoot)return
 const root=this.attachShadow({mode:'open'})
 const metric=(key,icon,title,sub='')=>`<button data-key="${key}"><span><ha-icon icon="mdi:${icon}"></ha-icon>${title}</span><b id="${key}"></b><small>${sub}</small></button>`
 const pine=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 0v-8h-12l7-10h-5l7-10h-4l8-16 8 16H5l7 10H7l7 10H2v8Z"/>`
 root.innerHTML=`<style>
 :host{display:block;container-type:inline-size;--ink:var(--primary-text-color);--sub:var(--secondary-text-color);--paper:var(--ha-card-background,var(--card-background-color));--t:var(--primary-color);--line:color-mix(in srgb,var(--ink) 13%,transparent);--cool:color-mix(in srgb,var(--t) 57%,var(--ink));font-variant-numeric:tabular-nums}
 *{box-sizing:border-box}ha-card{overflow:hidden;border:1px solid var(--line);border-radius:22px;background:var(--paper);color:var(--ink);box-shadow:none}
 header{position:relative;background:linear-gradient(112deg,color-mix(in srgb,var(--t) 6%,var(--paper)),color-mix(in srgb,var(--t) 21%,var(--paper)));isolation:isolate;padding:28px 4%;overflow:hidden}
 svg{position:absolute;height:100%;right:0;bottom:0;z-index:-1;color:var(--cool);max-width:65%;mask-image:linear-gradient(90deg,transparent,#000 30%)}
 h1{font-size:clamp(32px,5cqw,54px);line-height:1.15;letter-spacing:-.04em;margin:12px 0;font-weight:720}
 label{font-size:11px;font-weight:700;letter-spacing:.15em;color:var(--cool)}
 .row{display:grid;grid-template-columns:repeat(4,1fr);padding:18px 0}.row+.row{border-top:1px solid var(--line)}
 button,a{font:inherit;color:inherit;background:none;border:0;text-align:left;cursor:pointer;text-decoration:none}
 button{padding:3px 0 3px 14%;border-left:1px solid var(--line)}button:first-child{border:0}
 button:hover b,a:hover{color:var(--cool)}span,small,p{color:var(--sub);font-size:13px;line-height:1.45}span,a{display:flex;align-items:center;gap:7px}
 ha-icon{--mdc-icon-size:19px;color:var(--cool)}b{display:block;font-size:clamp(22px,3cqw,32px);line-height:1.2;letter-spacing:-.035em;margin:7px 0 3px}small{font-size:12px}
 a{width:fit-content;font-weight:600;font-size:13px;padding:8px 13px;border-radius:22px;background:var(--paper);border:1px solid var(--line)}
 footer{padding:14px 3.5%;display:flex;align-items:center;flex-wrap:wrap;gap:12px 22px;background:color-mix(in srgb,var(--t) 5%,var(--paper));border-top:1px solid var(--line)}
 footer span{font-size:12px}i{width:9px;height:9px;background:var(--sub);border-radius:50%}i.on{background:#10b68a;box-shadow:0 0 0 3px #10b68a22}i.na{background:transparent;border:1px dashed var(--sub)}
 p{margin:0 0 14px;color:var(--ink)}.spin{transform-origin:404px 141px;animation:rotate 3s linear infinite paused}@keyframes rotate{to{transform:rotate(360deg)}}
 @media(prefers-reduced-motion:reduce){.spin{animation:none}}
 @container(min-width:761px){
 ha-card{display:grid;grid-template-columns:clamp(207px,24%,302px) minmax(0,1fr);border-radius:16px}
 header{grid-row:1/3;padding:14px 15px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}
 header svg{height:auto;max-width:92%;width:92%;opacity:.48;mask-image:linear-gradient(120deg,transparent 28%,#000 85%)}
 label{font-size:10px;letter-spacing:.07em}h1{font-size:clamp(23px,2.4cqw,30px);margin:7px 0 3px;overflow-wrap:anywhere}
 p{margin:0 0 9px}a{font-size:12px;padding:4px 9px}
 .row{padding:8px 0;grid-template-columns:repeat(4,minmax(0,1fr))}button{padding:1px 5px 1px 9%;line-height:1.15}
 span{font-size:12px;gap:4px}small{font-size:11px}ha-icon{--mdc-icon-size:16px}b{font-size:clamp(18px,2.1cqw,23px);margin:3px 0 2px}
 footer{grid-column:1/-1;padding:7px 16px;justify-content:space-evenly}
 }
 @container(max-width:620px){.row{grid-template-columns:1fr 1fr;padding:0}button{padding:15px 10%;border-bottom:1px solid var(--line)}button:nth-child(odd){border-left:0}button:first-child{border-bottom:1px solid var(--line)}button:nth-child(n+3){border-bottom:0}header{padding:21px 5%}svg{height:auto;max-width:72%;right:-6%;width:72%}label{font-size:10px}p{font-size:12px}footer{padding:14px 5%;display:grid;grid-template-columns:1fr 1fr;gap:10px}span{font-size:12px}small{font-size:11px}}
 </style><ha-card><header>
 <svg viewBox="0 0 540 192" aria-hidden="true"><circle cx="433" cy="50" r="31" fill="#ffc36d"/><circle cx="433" cy="50" r="39" fill="none" stroke="#ffc36d" opacity=".55"/>
 <g fill="currentColor"><path opacity=".15" d="M0 143L130 62 180 89 260 30 380 108 510 36 540 51V192H0Z"/><path opacity=".25" d="M0 175L212 71 336 145 461 76 540 115V192H0Z"/>
 <path opacity=".45" d="M0 192Q154 117 285 149T540 94V192Z"/>
 ${pine(212,161,1.8)}${pine(180,164,1.1)}${pine(482,150,2.1)}${pine(519,159,1.6)}
 <path opacity=".7" d="M0 192Q140 140 290 161T540 137V192Z"/></g>
 <path fill="#dae6e9" d="M241 104l64-47 64 47v58H241Z"/><path fill="#92b3bf" d="M305 57h78l63 47v58h-77v-58Z"/><path fill="#294a60" d="M226 107l79-59h80l76 59h-97l-59-46-63 46Z"/>
 <path stroke="#85afc4" fill="none" d="M325 57h56l53 41h-56ZM344 57l53 41m-35-41 53 41m-72-27h56m-38 14h56"/>
 <path fill="#fabc62" stroke="#426477" stroke-width="4" d="M256 115h30v29h-30zM324 115h30v29h-30zM293 86h23v18h-23z"/><path fill="#375568" d="M295 122h20v40h-20z"/>
 <rect x="377" y="115" width="82" height="52" rx="5" fill="#eff5f8" stroke="#557482" stroke-width="2"/><circle cx="404" cy="141" r="21" fill="#26465c"/>
 <g class="spin" fill="#b9dae3">${[0,90,180,270].map(a=>`<path transform="rotate(${a} 404 141)" d="M404 141q-16-18 0-18q11 0 0 18"/>`).join('')}</g><circle cx="404" cy="141" r="4" fill="#fff"/><path stroke="#668592" stroke-width="2" d="M431 130h21m-21 7h21m-21 7h21m-21 7h21"/>
 </svg><label>STIEBEL ELTRON · WPL 16S TREND</label><h1 id="mode"></h1><p id="weather"></p><a href="/wp-panorama/flussschema">Flussschema <ha-icon icon="mdi:arrow-right"></ha-icon></a></header>
 <div class="row">${metric('room','home-thermometer-outline','Raum','Soll <em id="rs"></em>')}${metric('ww','water-outline','Warmwasser','Soll <em id="ws"></em>')}${metric('vl','heating-coil','Vorlauf FBH','Rücklauf <em id="rl"></em>')}${metric('buffer','storage-tank-outline','Puffer','Soll <em id="bs"></em>')}</div>
 <div class="row">${metric('power','flash-outline','Leistung','Minutenmittel')}${metric('flow','waves','Volumenstrom','Druck <em id="bar"></em>')}${metric('sum','counter','Strom heute','Heizen + WW')}${metric('cost','currency-eur','Kosten heute','<em id="price"></em>')}</div>
 <footer>${['Verdichter','Heizkreis','Ladepumpe','WW-Anforderung'].map((l,i)=>`<span><i></i>${l} <strong id="p${i}"></strong></span>`).join('')}</footer></ha-card><style>em{font-style:normal}</style>`
 root.querySelectorAll('button').forEach(b=>b.onclick=()=>{let id=this.ids[b.dataset.key];if(id)this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));else location.assign('/wp-panorama/strombilanz')})
 }
 set hass(h){this.h=h;if(this.promise!==getPrefs(h)){this.promise=getPrefs(h);this.promise.then(p=>{this.prefs=p;this.update()})}this.update()}
 update(){
 const root=this.shadowRoot,h=this.h,ids=this.ids={},put=(key,v)=>{const e=root.getElementById(key);if(e.textContent!==v)e.textContent=v}
 const val=k=>h.states['sensor.heatingpump_'+k]?.state,bin=k=>h.states['binary_sensor.heatingpump_'+k]?.state
 for(const [k,s] of Object.entries({room:'fek_raumtemperatur',rs:'fek_raum_solltemperatur',ww:'warmwassertemperatur',ws:'speicher_soll_temperatur',vl:'vorlauf_fussbodenheizung',rl:'rucklauf_heizung',buffer:'puffertemperatur',bs:'puffer_solltemperatur',flow:'volumenstrom',bar:'heizungsdruck',power:'elektrische_leistung_berechnet'})){
 ids[k]='sensor.heatingpump_'+s;const a=h.states[ids[k]],n=number(a?.state);put(k,n===null?'–':fmt(n,k==='power'?0:['bar','flow'].includes(k)?2:1)+' '+(a.attributes.unit_of_measurement||''))}
 let mode=val('aktueller_betriebsstatus')
 put('mode',!mode||['unknown','unavailable'].includes(mode)?'Status offen':mode)
 put('weather',fmt(number(val('aussentemperatur')))+' °C außen · '+fmt(number(val('verdichterfrequenz_ist')),0)+' Hz')
 const x=energy(val('stromverbrauch_heizung_heute')),y=energy(val('stromverbrauch_warmwasser_heute')),z=x===null||y===null?null:x+y,price=readTariff(h,this.prefs)
 put('sum',z===null?'–':fmt(z)+' kWh');put('cost',euro(z===null||price===null?null:z*price));put('price',bin('energiedaten_aktuell')!=='on'?'Datenstand prüfen':price===null?'Tarif offen':fmt(price*100)+' ct/kWh')
 root.querySelector('.spin').style.animationPlayState=number(val('lufterleistung_relativ'))>0?'running':'paused'
 ;['verdichter','heizkreispumpe','pufferladepumpe','warmwasserladepumpe'].forEach((k,i)=>{const a=bin(k+(i===0?'_aktiv':'_wpm_relaissignal_vorlaufig'));put('p'+i,a==='on'?'Ein':a==='off'?'Aus':'–');root.getElementById('p'+i).parentElement.firstElementChild.className=a==='on'?'on':a==='off'?'':'na'})
 }
}
if(!customElements.get('panorama-home'))customElements.define('panorama-home',PanoramaHome)

class PanoramaPicture extends HTMLElement{
 setConfig(c){this.cfg=c;this.dark=null;this.build()}
 set hass(h){this.h=h;this.build();if(this.card)this.card.hass=h}
 async build(){
  if(!this.h||!this.cfg)return
  const dark=!!this.h.themes.darkMode
  if(this.dark===dark)return
  this.dark=dark
  const {light,...c}=JSON.parse(JSON.stringify(this.cfg))
  c.type='picture-elements'
  if(!dark){c.image=light;for(const e of c.elements)if(e.type==='state-label'){e.style.color='#17374e';e.style['text-shadow']='none'}}
  const helpers=await window.loadCardHelpers()
  if(dark!==this.dark)return
  this.card=helpers.createCardElement(c);this.card.hass=this.h
  this.style.display='block';this.replaceChildren(this.card)
 }
}
if(!customElements.get('panorama-picture'))customElements.define('panorama-picture',PanoramaPicture)
})();
