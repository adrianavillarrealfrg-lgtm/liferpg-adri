// LifeRPG – Adri (PWA single-file app)
// Uses localStorage for persistence. This mirrors the canvas version with your preloaded goals/habits.

const AREAS_DEFAULT = [
  "Salud",
  "Relación",
  "Carrera",
  "Finanzas",
  "Crecimiento personal",
];

function levelFromXP(xp){
  let level=1, need=0;
  while(xp>=need){ level+=1; need=(level-1)*(level-2)*100; if(level>100) break; }
  return Math.max(1, level-1);
}

const STORAGE_KEY = "lifeRPG-smart-adri-pwa-v2";

function defaultState(){
  return {
    version: 2,
    avatar: { hp: 1000, maxHp: 1000, coins: 0 },
    areas: AREAS_DEFAULT,
    xp: Object.fromEntries(AREAS_DEFAULT.map(a => [a, 0])),
    goals: [
      { id: crypto.randomUUID(), area: "Salud", title: "Bajar de 104 kg a 70 kg", specific: "Reducir 34 kg con plan alimentario + ejercicio estructurado.", measurable: "Pésame semanal con registro; –2 kg/mes.", achievable: "Meal‑prep 3×/sem + ejercicio 30 min/día (6×/sem).", relevant: "Mejor salud metabólica, energía y autoestima.", timebound: "Checkpoints mensuales; evaluación cada 4 semanas.", deadlineISO: new Date("2026-02-01").toISOString(), createdAt: Date.now(), done: false },
      { id: crypto.randomUUID(), area: "Relación", title: "Fortalecer relación con Kike", specific: "1 date night + 1 conversación profunda/sem.", measurable: "2 hitos/sem registrados.", achievable: "Usar guías de comunicación + journaling conjunto.", relevant: "Mejorar conexión y resolución de conflictos.", timebound: "Revisión trimestral de objetivos.", deadlineISO: new Date("2026-12-31").toISOString(), createdAt: Date.now(), done: false },
      { id: crypto.randomUUID(), area: "Carrera", title: "Preparación para Servicio Social", specific: "Checklist de habilidades + plan de estudio 1 h/día.", measurable: "Horas semanales registradas; checklist mensual.", achievable: "Materiales UANL + simulaciones.", relevant: "Desempeño competente y satisfacción profesional.", timebound: "Ago 2026–Ago 2027.", deadlineISO: new Date("2027-08-01").toISOString(), createdAt: Date.now(), done: false },
      { id: crypto.randomUUID(), area: "Carrera", title: "Aprobar ENARM 2027 con puntaje competitivo", specific: "Plan 2 h/día (6×/sem), 1 simulador/mes, 90% Anki.", measurable: "Horas/sem, % tarjetas, simuladores completados.", achievable: "Rutina anclada a horario actual; descansos programados.", relevant: "Acceder a especialidad médica deseada.", timebound: "Examen estimado sep 2027.", deadlineISO: new Date("2027-09-01").toISOString(), createdAt: Date.now(), done: false },
      { id: crypto.randomUUID(), area: "Finanzas", title: "Aprender finanzas y presupuesto conjunto con Kike", specific: "Registrar ingresos/gastos semanal + reunión financiera mensual.", measurable: "Registro 3×/sem + 1 reunión/mes.", achievable: "Usar hoja/Notion simple compartida.", relevant: "Estabilidad y metas compartidas.", timebound: "Primer ahorro conjunto formal para 1 dic 2025.", deadlineISO: new Date("2025-12-01").toISOString(), createdAt: Date.now(), done: false },
      { id: crypto.randomUUID(), area: "Crecimiento personal", title: "Aprender piano – primera canción completa", specific: "Practicar acordes y lectura básica.", measurable: "3 prácticas/sem de 30 min + 1 lección teórica/sem.", achievable: "App de acordes y videos guiados.", relevant: "Disciplina, disfrute y relajación.", timebound: "Tocar canción completa para 1 jun 2026.", deadlineISO: new Date("2026-06-01").toISOString(), createdAt: Date.now(), done: false },
    ],
    habits: [
      { id: crypto.randomUUID(), name: "Ejercicio 30 min", area: "Salud", type: "good", xp: 40, hp: 10, coins: 20, freq: "daily", target: 1 },
      { id: crypto.randomUUID(), name: "Meal‑prep/Plan de comidas", area: "Salud", type: "good", xp: 30, hp: 0, coins: 15, freq: "weekly", target: 3 },
      { id: crypto.randomUUID(), name: "Registro de peso", area: "Salud", type: "good", xp: 20, hp: 0, coins: 10, freq: "weekly", target: 1 },
      { id: crypto.randomUUID(), name: "Chatarra nocturna", area: "Salud", type: "bad", xp: 0, hp: -30, coins: -150, freq: "adlib", target: 0 },
      { id: crypto.randomUUID(), name: "Desvelarse > 00:30", area: "Salud", type: "bad", xp: 0, hp: -25, coins: -100, freq: "adlib", target: 0 },

      { id: crypto.randomUUID(), name: "Date night", area: "Relación", type: "good", xp: 50, hp: 0, coins: 30, freq: "weekly", target: 1 },
      { id: crypto.randomUUID(), name: "Conversación profunda", area: "Relación", type: "good", xp: 40, hp: 0, coins: 20, freq: "weekly", target: 1 },
      { id: crypto.randomUUID(), name: "Journaling en pareja", area: "Relación", type: "good", xp: 20, hp: 0, coins: 10, freq: "weekly", target: 2 },

      { id: crypto.randomUUID(), name: "Estudio 120 min (deep work)", area: "Carrera", type: "good", xp: 80, hp: 0, coins: 40, freq: "daily", target: 1 },
      { id: crypto.randomUUID(), name: "Anki/Repaso 30 min", area: "Carrera", type: "good", xp: 30, hp: 0, coins: 15, freq: "daily", target: 1 },
      { id: crypto.randomUUID(), name: "Simulador/Examen", area: "Carrera", type: "good", xp: 120, hp: 0, coins: 60, freq: "weekly", target: 1 },

      { id: crypto.randomUUID(), name: "Registrar gastos", area: "Finanzas", type: "good", xp: 20, hp: 0, coins: 10, freq: "weekly", target: 3 },
      { id: crypto.randomUUID(), name: "Reunión financiera con Kike", area: "Finanzas", type: "good", xp: 80, hp: 0, coins: 50, freq: "weekly", target: 1 },
      { id: crypto.randomUUID(), name: "Ahorro semanal", area: "Finanzas", type: "good", xp: 30, hp: 0, coins: 30, freq: "weekly", target: 1 },

      { id: crypto.randomUUID(), name: "Práctica piano 30 min", area: "Crecimiento personal", type: "good", xp: 35, hp: 10, coins: 15, freq: "weekly", target: 3 },
      { id: crypto.randomUUID(), name: "Lección teórica", area: "Crecimiento personal", type: "good", xp: 25, hp: 0, coins: 10, freq: "weekly", target: 1 },
      { id: crypto.randomUUID(), name: "Video/Clase guiada", area: "Crecimiento personal", type: "good", xp: 20, hp: 0, coins: 10, freq: "weekly", target: 1 },
    ],
    log: [],
    shop: [
      { id: crypto.randomUUID(), name: "Cerveza (controlada)", price: 200, hp: -10, xp: 0, note: "Solo si cumpliste 6/7 entrenos." },
      { id: crypto.randomUUID(), name: "Café especial", price: 120, hp: 0, xp: 10, note: "Pequeña recompensa." },
      { id: crypto.randomUUID(), name: "Libro de piano / partitura", price: 400, hp: 0, xp: 40, note: "Al dominar una pieza." },
      { id: crypto.randomUUID(), name: "Masaje de recuperación", price: 800, hp: 60, xp: 0, note: "Al cumplir 4 semanas de consistencia." },
      { id: crypto.randomUUID(), name: "Outfit nuevo", price: 1500, hp: 0, xp: 80, note: "Cada 5 kg perdidos." },
      { id: crypto.randomUUID(), name: "Fin de semana juntos", price: 2500, hp: 0, xp: 120, note: "Después de un trimestre cumpliendo relación+estudios." },
    ],
    reviveQuest: { requiredKm: 50, maxHours: 24, isLocked: false },
  };
}

function usePersistentState(){
  const [state, setState] = React.useState(() => {
    try { const raw = localStorage.getItem(STORAGE_KEY); if(raw) return JSON.parse(raw); } catch(e) {}
    return defaultState();
  });
  React.useEffect(()=>{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }, [state]);
  return [state, setState];
}

// --- UI helpers ---
function Badge({children}){ return <span className="inline-block rounded-full border px-3 py-1 text-xs font-medium">{children}</span>; }
function Section({title, right, children}){
  return <div className="rounded-2xl border p-4 shadow-sm bg-white/5">{/* dark ready */}
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-lg font-semibold">{title}</h2>{right}
    </div>{children}
  </div>;
}
function ProgressBar({value, max}){
  const pct = Math.max(0, Math.min(100, Math.round((value/max)*100)));
  return <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-800">
    <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500" style={{width:`${pct}%`}}/>
  </div>;
}
function Stat({label, value, sub}){
  return <div className="rounded-xl border p-3 text-center">
    <div className="text-2xl font-bold">{value}</div>
    <div className="text-xs text-zinc-400">{label}</div>
    {sub && <div className="text-[10px] text-zinc-500">{sub}</div>}
  </div>;
}
function niceDate(ts){ try{return new Date(ts).toLocaleString();}catch(_){return String(ts);} }

// --- App ---
function App(){
  const [state, setState] = usePersistentState();
  const [tab, setTab] = React.useState("dashboard");
  const levels = React.useMemo(()=>{
    const o={}; for(const a of state.areas) o[a]=levelFromXP(state.xp[a]||0); return o;
  },[state.areas, state.xp]);
  const totalLevel = React.useMemo(()=>Object.values(levels).reduce((a,b)=>a+b,0),[levels]);
  const isDead = state.avatar.hp<=0;

  function addXP(area, amount){ setState(s=>({...s, xp:{...s.xp, [area]: Math.max(0,(s.xp[area]||0)+amount)}})); }
  function addCoins(n){ setState(s=>({...s, avatar:{...s.avatar, coins: Math.max(0, s.avatar.coins+n)}})); }
  function addHP(n){ setState(s=>({...s, avatar:{...s.avatar, hp: Math.max(0, Math.min(s.avatar.maxHp, s.avatar.hp+n))}})); }

  function logHabit(h){
    if(isDead) return;
    const entry = { id: crypto.randomUUID(), habitId:h.id, name:h.name, area:h.area, deltaXP:h.xp, deltaHP:h.hp, deltaCoins:h.coins, timestamp: Date.now() };
    setState(s=>({...s, log:[entry, ...s.log].slice(0,500)}));
    if(h.xp) addXP(h.area, h.xp);
    if(h.coins) addCoins(h.coins);
    if(h.hp) addHP(h.hp);
  }
  function addHabit(h){ setState(s=>({...s, habits:[h, ...s.habits]})); }
  function deleteHabit(id){ setState(s=>({...s, habits:s.habits.filter(x=>x.id!==id)})); }
  function addGoal(g){ setState(s=>({...s, goals:[g, ...s.goals]})); }
  function toggleGoalDone(id){ setState(s=>({...s, goals:s.goals.map(g=>g.id===id?{...g, done:!g.done}:g)})); }
  function buy(item){
    if(isDead) return;
    if(state.avatar.coins<item.price) return alert("No tienes suficientes varos.");
    addCoins(-item.price);
    if(item.hp) addHP(item.hp);
    if(item.xp) addXP("Crecimiento personal", item.xp);
    setState(s=>({...s, log:[{id:crypto.randomUUID(), habitId:null, name:`Compra: ${item.name}`, area:"Recompensas", deltaXP:item.xp||0, deltaHP:item.hp||0, deltaCoins:-item.price, timestamp:Date.now()}, ...s.log].slice(0,500)}));
  }
  function exportData(){
    const blob = new Blob([JSON.stringify(state,null,2)], {type:"application/json"});
    const url = URL.createObjectURL(blob); const a=document.createElement("a");
    a.href=url; a.download=`LifeRPG-Adri-${new Date().toISOString().slice(0,10)}.json`; a.click(); URL.revokeObjectURL(url);
  }
  function importData(e){
    const f=e.target.files?.[0]; if(!f) return;
    const r=new FileReader(); r.onload=()=>{ try{ setState(JSON.parse(String(r.result))); }catch{ alert("Archivo inválido"); } }; r.readAsText(f);
  }

  // Revive quest
  const [questKm, setQuestKm] = React.useState(0);
  const [questHours, setQuestHours] = React.useState(0);
  function attemptRevive(){
    const {requiredKm, maxHours} = state.reviveQuest;
    if(questKm>=requiredKm && questHours>0 && questHours<=maxHours){
      setState(s=>({...s, avatar:{...s.avatar, hp: Math.min(200, s.avatar.maxHp*0.2)}, log:[{id:crypto.randomUUID(), habitId:null, name:`REVIVE QUEST: ${questKm} km en ${questHours} h`, area:\"Sistema\", deltaXP:0, deltaHP: Math.min(200, s.avatar.maxHp*0.2), deltaCoins:0, timestamp:Date.now()}, ...s.log]}));
      setQuestKm(0); setQuestHours(0);
    } else { alert(\"Aún no cumples la misión: 50 km en ≤ 24 h.\"); }
  }

  function smartCheck(g){
    const issues=[];
    if(!g.specific?.trim()) issues.push(\"S\");
    if(!g.measurable?.trim()) issues.push(\"M\");
    if(!g.achievable?.trim()) issues.push(\"A\");
    if(!g.relevant?.trim()) issues.push(\"R\");
    if(!g.timebound?.trim()) issues.push(\"T\");
    if(!g.deadlineISO) issues.push(\"Fecha límite\");
    return issues;
  }

  const Header = (<div className="mb-4 flex items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-emerald-500" />
      <div>
        <div className="text-xl font-bold">LifeRPG – Adri</div>
        <div className="text-xs text-zinc-400">Convierte tus metas SMART en juego ✨</div>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <button onClick={exportData} className="rounded-xl border px-3 py-2 text-sm hover:bg-zinc-900">Exportar</button>
      <label className="rounded-xl border px-3 py-2 text-sm hover:bg-zinc-900 cursor-pointer">
        Importar
        <input type="file" accept="application/json" className="hidden" onChange={importData}/>
      </label>
    </div>
  </div>);

  const Tabs = (<div className="mb-4 flex flex-wrap items-center gap-2">
    {[[\"dashboard\",\"Tablero\"],[\"habits\",\"Hábitos\"],[\"goals\",\"Metas SMART\"],[\"shop\",\"Tiendita\"],[\"log\",\"Historial\"],[\"settings\",\"Ajustes\"]].map(([id,label])=>(
      <button key={id} onClick={()=>setTab(id)} className={`rounded-full border px-3 py-1 text-sm ${tab===id?\"bg-white text-zinc-900\":\"hover:bg-zinc-900\"}`}>{label}</button>
    ))}
  </div>);

  const Dashboard = (<div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
    <Section title="Avatar" right={<Badge>HP: {state.avatar.hp}/{state.avatar.maxHp}</Badge>}>
      <div className="flex items-center gap-4">
        <div className={`w-24 h-24 rounded-3xl ${isDead?\"grayscale\":\"\"} bg-gradient-to-br from-pink-500 to-violet-500`} />
        <div className="flex-1 space-y-2">
          <ProgressBar value={state.avatar.hp} max={state.avatar.maxHp}/>
          <div className="flex gap-2">
            <Stat label="Varos" value={`$${state.avatar.coins}`}/>
            <Stat label="Total Lv." value={totalLevel} sub="suma de áreas"/>
          </div>
          <div className="flex gap-2">
            <button onClick={()=>addHP(10)} disabled={isDead} className="rounded-xl border px-3 py-2 text-sm disabled:opacity-50">Curar +10</button>
            <button onClick={()=>addHP(-20)} disabled={isDead} className="rounded-xl border px-3 py-2 text-sm disabled:opacity-50">Daño -20</button>
          </div>
        </div>
      </div>
      {isDead && (<div className="mt-4 space-y-2 rounded-xl border border-red-400/40 bg-red-900/20 p-3 text-sm">
        <div className="font-semibold">Has perdido todos tus puntos de vida 💀</div>
        <div>Para revivir: completa la misión de {state.reviveQuest.requiredKm} km en ≤ {state.reviveQuest.maxHours} horas.</div>
        <div className="flex flex-wrap items-end gap-2">
          <label className="text-xs">Kilómetros <input type="number" value={questKm} onChange={e=>setQuestKm(Number(e.target.value))} className="ml-2 w-24 rounded-md border p-1 text-sm"/></label>
          <label className="text-xs">Horas <input type="number" value={questHours} onChange={e=>setQuestHours(Number(e.target.value))} className="ml-2 w-24 rounded-md border p-1 text-sm"/></label>
          <button onClick={attemptRevive} className="rounded-xl border px-3 py-1 text-sm">Intentar revivir</button>
        </div>
      </div>)}
    </Section>

    <Section title="Niveles por área" right={<Badge>{state.areas.length} áreas</Badge>}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {state.areas.map(a => (<div key={a} className="rounded-xl border p-3">
          <div className="mb-1 flex items-center justify-between text-sm font-medium"><span>{a}</span><span>Lv {levels[a]}</span></div>
          <ProgressBar value={state.xp[a] % 1000} max={1000}/>
          <div className="mt-1 text-[11px] text-zinc-500">XP total: {state.xp[a]}</div>
        </div>))}
      </div>
    </Section>

    <Section title="Acciones rápidas">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
        {state.habits.slice(0, 9).map(h => (<button key={h.id} disabled={isDead} onClick={()=>logHabit(h)} className="rounded-xl border p-2 text-left hover:bg-zinc-900 disabled:opacity-50">
          <div className="text-sm font-semibold">{h.name}</div>
          <div className="mt-1 flex gap-2 text-[10px] text-zinc-400">
            {h.xp!==0 && <Badge>+{h.xp} XP</Badge>}
            {h.coins!==0 && <Badge>{h.coins>0?\"+\":\"\"}{h.coins} $</Badge>}
            {h.hp!==0 && <Badge>{h.hp>0?\"+\":\"\"}{h.hp} HP</Badge>}
          </div>
        </button>))}
      </div>
    </Section>
  </div>);

  const Habits = (<div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
    <Section title="Tus hábitos">
      <div className="space-y-2">
        {state.habits.map(h => (<div key={h.id} className="flex items-center justify-between gap-2 rounded-xl border p-2">
          <div>
            <div className="text-sm font-semibold">{h.name} <span className="text-xs text-zinc-400">· {h.area}</span></div>
            <div className="mt-1 flex flex-wrap gap-1 text-[10px] text-zinc-400">
              <Badge>{h.type==="good"?"positivo":"negativo"}</Badge>
              {h.freq!=="adlib" && <Badge>{h.freq} objetivo: {h.target}</Badge>}
              {h.xp!==0 && <Badge>XP {h.xp}</Badge>}
              {h.hp!==0 && <Badge>HP {h.hp}</Badge>}
              {h.coins!==0 && <Badge>{h.coins>0?\"+\":\"\"}{h.coins} $</Badge>}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={()=>logHabit(h)} disabled={isDead} className="rounded-lg border px-2 py-1 text-xs disabled:opacity-50">Registrar</button>
            <button onClick={()=>deleteHabit(h.id)} className="rounded-lg border px-2 py-1 text-xs">Borrar</button>
          </div>
        </div>))}
      </div>
    </Section>

    <Section title="Nuevo hábito"><HabitForm areas={state.areas} onAdd={addHabit}/></Section>

    <Section title="Consejo rápido">
      <div className="text-sm text-zinc-300">Define algunos hábitos negativos con costo de HP/varos para indulgencias <b>controladas</b>. La tienda refuerza la adherencia.</div>
    </Section>
  </div>);

  const Goals = (<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
    <Section title="Nuevas metas SMART">
      <GoalForm areas={state.areas} onAdd={g=>{
        const issues = smartCheck(g);
        if(issues.length && !confirm(`Tu meta no cumple con:\\n- ${issues.join(\"\\n- \")}\\n\\n¿Agregarla de todas formas?`)) return;
        addGoal(g);
      }}/>
    </Section>
    <Section title="Tus metas">
      <div className="space-y-2">
        {state.goals.length===0 && <div className="text-sm text-zinc-400">Aún no agregas metas. ¡Crea la primera arriba!</div>}
        {state.goals.map(g => (<div key={g.id} className="rounded-xl border p-3">
          <div className="mb-1 flex items-center justify-between">
            <div className="font-semibold">{g.title} <span className="text-xs text-zinc-400">· {g.area}</span></div>
            <div className="flex items-center gap-2">
              <Badge>{new Date(g.deadlineISO).toLocaleDateString()}</Badge>
              <label className="text-xs"><input type="checkbox" checked={!!g.done} onChange={()=>toggleGoalDone(g.id)} className="mr-1 align-middle"/>Completada</label>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 text-[12px] text-zinc-200">
            <div><b>S:</b> {g.specific}</div>
            <div><b>M:</b> {g.measurable}</div>
            <div><b>A:</b> {g.achievable}</div>
            <div><b>R:</b> {g.relevant}</div>
            <div className="md:col-span-2"><b>T:</b> {g.timebound}</div>
          </div>
        </div>))}
      </div>
    </Section>
  </div>);

  const Shop = (<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    <Section title="Tiendita (recompensas)">
      <div className="grid grid-cols-1 gap-2">
        {state.shop.map(it => (<div key={it.id} className="flex items-center justify-between rounded-xl border p-3">
          <div>
            <div className="font-semibold">{it.name}</div>
            <div className="text-xs text-zinc-400">{it.note}</div>
            <div className="mt-1 flex gap-1 text-[10px] text-zinc-400">
              <Badge>${it.price}</Badge>
              {it.hp!==0 && <Badge>{it.hp} HP</Badge>}
              {it.xp!==0 && <Badge>+{it.xp} XP</Badge>}
            </div>
          </div>
          <button onClick={()=>buy(it)} disabled={isDead} className="rounded-xl border px-3 py-1 text-sm disabled:opacity-50">Comprar</button>
        </div>))}
      </div>
    </Section>
    <Section title="Tip">
      <div className="text-sm text-zinc-300">Compra <i>solo</i> si cumpliste tus objetivos de la semana. La tiendita está para reforzar.</div>
    </Section>
  </div>);

  const Log = (<Section title="Historial de acciones">
    <div className="max-h-[420px] overflow-auto">
      {state.log.length===0 && <div className="text-sm text-zinc-400">Sin registros todavía.</div>}
      <ul className="space-y-2">
        {state.log.map(e => (<li key={e.id} className="rounded-xl border p-2 text-sm">
          <div className="flex items-center justify-between">
            <div className="font-medium">{e.name}</div>
            <div className="text-xs text-zinc-400">{niceDate(e.timestamp)}</div>
          </div>
          <div className="mt-1 flex flex-wrap gap-1 text-[10px] text-zinc-400">
            {e.deltaXP!==0 && <Badge>{e.deltaXP>0?\"+\":\"\"}{e.deltaXP} XP</Badge>}
            {e.deltaCoins!==0 && <Badge>{e.deltaCoins>0?\"+\":\"\"}{e.deltaCoins} $</Badge>}
            {e.deltaHP!==0 && <Badge>{e.deltaHP>0?\"+\":\"\"}{e.deltaHP} HP</Badge>}
            {e.area && <Badge>{e.area}</Badge>}
          </div>
        </li>))}
      </ul>
    </div>
  </Section>);

  const Settings = (<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    <Section title="Áreas">
      <AreasEditor areas={state.areas} onChange={(areas)=>{
        const nextXP={...state.xp}; for(const a of areas) if(!(a in nextXP)) nextXP[a]=0;
        for(const k of Object.keys(nextXP)) if(!areas.includes(k)) delete nextXP[k];
        setState({...state, areas, xp: nextXP});
      }}/>
    </Section>
    <Section title="Avatar & economía">
      <div className="space-y-2 text-sm">
        <div><label className="block text-xs">HP actual <input type="number" value={state.avatar.hp} onChange={e=>setState({...state, avatar:{...state.avatar, hp:Number(e.target.value)}})} className="mt-1 w-24 rounded-md border p-1 text-sm"/></label></div>
        <div><label className="block text-xs">HP máximo <input type="number" value={state.avatar.maxHp} onChange={e=>setState({...state, avatar:{...state.avatar, maxHp:Number(e.target.value)}})} className="mt-1 w-24 rounded-md border p-1 text-sm"/></label></div>
        <div><label className="block text-xs">Varos <input type="number" value={state.avatar.coins} onChange={e=>setState({...state, avatar:{...state.avatar, coins:Number(e.target.value)}})} className="mt-1 w-24 rounded-md border p-1 text-sm"/></label></div>
      </div>
    </Section>
    <Section title="Reseteo rápido">
      <div className="flex gap-2">
        <button onClick={()=>{ if(confirm("¿Reiniciar TODO el juego?")) setState(defaultState()); }} className="rounded-xl border px-3 py-2 text-sm">Reiniciar</button>
        <button onClick={()=>{ if(confirm("¿Vaciar historial?")) setState({...state, log:[]}); }} className="rounded-xl border px-3 py-2 text-sm">Vaciar historial</button>
      </div>
    </Section>
  </div>);

  return (<div className="container">
    {Header}{Tabs}
    {tab==="dashboard" && Dashboard}
    {tab==="habits" && Habits}
    {tab==="goals" && Goals}
    {tab==="shop" && Shop}
    {tab==="log" && Log}
    {tab==="settings" && Settings}
    <div className="mt-6 text-center text-xs text-zinc-500">Hecho con cariño para Adri ❤️ · Todo se guarda localmente.</div>
  </div>);
}

// Forms
function HabitForm({areas, onAdd}){
  const [name,setName]=React.useState(""); const [area,setArea]=React.useState(areas[0]);
  const [type,setType]=React.useState("good"); const [xp,setXp]=React.useState(20);
  const [hp,setHp]=React.useState(0); const [coins,setCoins]=React.useState(10);
  const [freq,setFreq]=React.useState("daily"); const [target,setTarget]=React.useState(1);
  function submit(e){ e.preventDefault(); if(!name.trim()) return;
    onAdd({ id: crypto.randomUUID(), name, area, type, xp:Number(xp), hp:Number(hp), coins:Number(coins), freq, target:Number(target)}); setName(""); }
  return (<form onSubmit={submit} className="space-y-2 text-sm">
    <div><label className="text-xs">Nombre del hábito</label><input className="mt-1 w-full rounded-md border p-2" value={name} onChange={e=>setName(e.target.value)} placeholder="p. ej., Beber 2L de agua"/></div>
    <div className="grid grid-cols-2 gap-2">
      <label className="text-xs">Área<select className="mt-1 w-full rounded-md border p-2" value={area} onChange={e=>setArea(e.target.value)}>{areas.map(a=><option key={a}>{a}</option>)}</select></label>
      <label className="text-xs">Tipo<select className="mt-1 w-full rounded-md border p-2" value={type} onChange={e=>setType(e.target.value)}><option value="good">positivo</option><option value="bad">negativo</option></select></label>
    </div>
    <div className="grid grid-cols-3 gap-2">
      <label className="text-xs">XP<input type="number" className="mt-1 w-full rounded-md border p-2" value={xp} onChange={e=>setXp(e.target.value)}/></label>
      <label className="text-xs">HP<input type="number" className="mt-1 w-full rounded-md border p-2" value={hp} onChange={e=>setHp(e.target.value)}/></label>
      <label className="text-xs">Varos ±<input type="number" className="mt-1 w-full rounded-md border p-2" value={coins} onChange={e=>setCoins(e.target.value)}/></label>
    </div>
    <div className="grid grid-cols-2 gap-2">
      <label className="text-xs">Frecuencia<select className="mt-1 w-full rounded-md border p-2" value={freq} onChange={e=>setFreq(e.target.value)}><option value="daily">diaria</option><option value="weekly">semanal</option><option value="adlib">libre</option></select></label>
      {freq!=="adlib" && <label className="text-xs">Objetivo por periodo<input type="number" className="mt-1 w-full rounded-md border p-2" value={target} onChange={e=>setTarget(e.target.value)}/></label>}
    </div>
    <button className="w-full rounded-xl border px-3 py-2">Agregar hábito</button>
  </form>);
}
function GoalForm({areas, onAdd}){
  const [title,setTitle]=React.useState(""); const [area,setArea]=React.useState(areas[0]);
  const [specific,setSpecific]=React.useState(""); const [measurable,setMeasurable]=React.useState("");
  const [achievable,setAchievable]=React.useState(""); const [relevant,setRelevant]=React.useState("");
  const [timebound,setTimebound]=React.useState(""); const [deadline,setDeadline]=React.useState("");
  function submit(e){ e.preventDefault(); if(!title.trim()) return;
    onAdd({ id: crypto.randomUUID(), title, area, specific, measurable, achievable, relevant, timebound, deadlineISO: deadline?new Date(deadline).toISOString():null, createdAt: Date.now(), done:false });
    setTitle(""); setSpecific(""); setMeasurable(""); setAchievable(""); setRelevant(""); setTimebound(""); setDeadline("");
  }
  return (<form onSubmit={submit} className="space-y-2 text-sm">
    <div><label className="text-xs">Título de la meta</label><input className="mt-1 w-full rounded-md border p-2" value={title} onChange={e=>setTitle(e.target.value)} placeholder="p. ej., Bajar 10 kg con salud"/></div>
    <div className="grid grid-cols-2 gap-2">
      <label className="text-xs">Área<select className="mt-1 w-full rounded-md border p-2" value={area} onChange={e=>setArea(e.target.value)}>{areas.map(a=><option key={a}>{a}</option>)}</select></label>
      <label className="text-xs">Fecha límite<input type="date" className="mt-1 w-full rounded-md border p-2" value={deadline} onChange={e=>setDeadline(e.target.value)}/></label>
    </div>
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
      <div><label className="text-xs">S – Específica</label><textarea className="mt-1 w-full rounded-md border p-2" rows={2} value={specific} onChange={e=>setSpecific(e.target.value)} placeholder="¿Qué exactamente vas a lograr?"/></div>
      <div><label className="text-xs">M – Medible</label><textarea className="mt-1 w-full rounded-md border p-2" rows={2} value={measurable} onChange={e=>setMeasurable(e.target.value)} placeholder="¿Cómo medirás el avance?"/></div>
      <div><label className="text-xs">A – Alcanzable</label><textarea className="mt-1 w-full rounded-md border p-2" rows={2} value={achievable} onChange={e=>setAchievable(e.target.value)} placeholder="¿Es realista dadas tus circunstancias?"/></div>
      <div><label className="text-xs">R – Relevante</label><textarea className="mt-1 w-full rounded-md border p-2" rows={2} value={relevant} onChange={e=>setRelevant(e.target.value)} placeholder="¿Por qué importa para ti ahora?"/></div>
      <div className="md:col-span-2"><label className="text-xs">T – Tiempo‑límite</label><textarea className="mt-1 w-full rounded-md border p-2" rows={2} value={timebound} onChange={e=>setTimebound(e.target.value)} placeholder="¿Plan y checkpoints con fechas?"/></div>
    </div>
    <button className="w-full rounded-xl border px-3 py-2">Agregar meta</button>
  </form>);
}
function AreasEditor({areas, onChange}){
  const [list,setList]=React.useState(areas); React.useEffect(()=>setList(areas),[areas]);
  function addArea(){ const name=prompt("Nombre del área:"); if(name && !list.includes(name)) setList([...list, name]); }
  function removeArea(a){ setList(list.filter(x=>x!==a)); }
  function save(){ onChange(list); }
  return (<div className="space-y-2 text-sm">
    <ul className="space-y-1">{list.map(a=>(<li key={a} className="flex items-center justify-between rounded-md border p-2"><span>{a}</span><button onClick={()=>removeArea(a)} className="rounded-lg border px-2 py-1 text-xs">Quitar</button></li>))}</ul>
    <div className="flex gap-2"><button onClick={addArea} className="rounded-xl border px-3 py-2 text-sm">Agregar área</button><button onClick={save} className="rounded-xl border px-3 py-2 text-sm">Guardar</button></div>
  </div>);
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
