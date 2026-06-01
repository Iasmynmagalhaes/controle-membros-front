import { useState } from "react";

const COMO_CONHECEU = [
  "Convite de amigo / familiar",
  "Redes sociais",
  "Passou em frente",
  "Evento evangelístico",
  "Outro",
];

const TIPOS_DECISAO = [
  "Aceitou Jesus pela primeira vez",
  "Reconciliação com Deus",
  "Renovação de compromisso",
  "Desejo de batismo",
];

const TIPOS_LOCAL = [
  "Culto dominical",
  "Culto de quarta-feira",
  "Culto de jovens",
  "Célula / Pequeno grupo",
  "Evento evangelístico",
  "Retiro",
  "Visita domiciliar",
  "Outro",
];

const LIDERES = [
  "Pastor Roberto",
  "Diácono Carlos",
  "Líder Ana Paula",
  "Líder João Marcos",
  "Outro membro",
];

const ENCAMINHAMENTOS = [
  "Visita pastoral agendada",
  "Integrado a uma célula",
  "Encaminhado ao discipulado",
  "Acompanhamento por telefone",
  "Sem encaminhamento definido",
];

const NAV_ITEMS = [
  {
    section: "Principal",
    items: [
      { icon: "ti-layout-dashboard", label: "Dashboard" },
      { icon: "ti-users", label: "Membros" },
      { icon: "ti-heart-handshake", label: "Decisões", active: true },
      { icon: "ti-droplet", label: "Batismos" },
    ],
  },
  {
    section: "Ministérios",
    items: [
      { icon: "ti-sitemap", label: "Ministérios" },
      { icon: "ti-home-heart", label: "Células" },
    ],
  },
  {
    section: "Pastoral",
    items: [
      { icon: "ti-notebook", label: "Acompanhamento" },
      { icon: "ti-chart-bar", label: "Relatórios" },
    ],
  },
];

function maskPhone(v) {
  v = v.replace(/\D/g, "");
  if (v.length <= 10) return v.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  return v.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      style={{
        width: 36,
        height: 20,
        borderRadius: 99,
        border: "none",
        background: checked ? "#1a1a1a" : "#ccc",
        position: "relative",
        cursor: "pointer",
        flexShrink: 0,
        transition: "background 0.2s",
      }}
    >
      <span
        style={{
          position: "absolute",
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: "white",
          top: 3,
          left: checked ? 19 : 3,
          transition: "left 0.2s",
        }}
      />
    </button>
  );
}

function Field({ label, required, children, span2 }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, gridColumn: span2 ? "span 2" : undefined }}>
      <label style={{ fontSize: 12, color: "#666", fontWeight: 500 }}>
        {label}
        {required && <span style={{ color: "#e24b4a", marginLeft: 2 }}>*</span>}
      </label>
      {children}
    </div>
  );
}

function SectionTitle({ icon, children }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 500, color: "#888",
      textTransform: "uppercase", letterSpacing: "0.07em",
      marginBottom: 12, paddingBottom: 8,
      borderBottom: "0.5px solid #e5e5e5",
      display: "flex", alignItems: "center", gap: 6,
    }}>
      <i className={`ti ${icon}`} style={{ fontSize: 14 }} aria-hidden="true" />
      {children}
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "7px 10px",
  border: "0.5px solid #ccc", borderRadius: 8,
  fontSize: 13, background: "transparent",
  color: "inherit", fontFamily: "inherit", outline: "none",
  boxSizing: "border-box",
};

const selectStyle = {
  ...inputStyle,
  appearance: "none",
  backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 10px center",
  paddingRight: 28,
};

const FORM_INITIAL = {
  nome: "", nascimento: "", celular: "", email: "",
  bairro: "", comoConheceu: "", dataDecisao: "",
  tipoDecisao: "", tipoLocal: "", nomeEvento: "",
  acompanhou: "", encaminhamento: "", observacoes: "",
  iniciouDiscipulado: false, dataDiscipulado: "",
  tornouSeMembro: false, dataMembro: "",
  batizadoAguas: false,
};

export default function CadastroDecisao({ onSave, token }) {
  const [form, setForm] = useState(FORM_INITIAL);
  const [status, setStatus] = useState({ msg: "Preencha os campos obrigatórios para salvar", type: "neutral" });

  const set = (field) => (e) => {
    let value = e.target ? e.target.value : e;
    if (field === "celular") value = maskPhone(value);
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggle = (field) => (val) => setForm((prev) => ({ ...prev, [field]: val }));

  const handleSave = async () => {
    const missing = [];
    if (!form.nome.trim()) missing.push("nome");
    if (!form.dataDecisao) missing.push("data da decisão");
    if (!form.tipoDecisao) missing.push("tipo de decisão");
    if (!form.tipoLocal) missing.push("local");
    if (!form.acompanhou) missing.push("quem acompanhou");

    if (missing.length) {
      setStatus({ msg: "Campos obrigatórios: " + missing.join(", "), type: "error" });
      return;
    }

    try {
      // Quando o backend estiver pronto, substitua pelo endpoint correto:
      // await axios.post("http://localhost:8080/api/decisoes", form, {
      //   headers: { Authorization: `Bearer ${token}` },
      // });
      if (onSave) onSave(form);
      setStatus({ msg: `Decisão de "${form.nome}" salva com sucesso!`, type: "success" });
    } catch (err) {
      setStatus({ msg: err.response?.data?.error || "Erro ao salvar decisão.", type: "error" });
    }
  };

  const handleCancel = () => {
    setForm(FORM_INITIAL);
    setStatus({ msg: "Preencha os campos obrigatórios para salvar", type: "neutral" });
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif", fontSize: 14 }}>

      {/* Sidebar */}
      <nav style={{ width: 220, flexShrink: 0, background: "#f7f7f5", borderRight: "0.5px solid #e5e5e5", padding: "1.25rem 0", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "0 1.25rem 1.25rem", borderBottom: "0.5px solid #e5e5e5", marginBottom: 12 }}>
          <i className="ti ti-building-church" style={{ fontSize: 20, color: "#888", display: "block", marginBottom: 6 }} aria-hidden="true" />
          <div style={{ fontSize: 13, fontWeight: 500 }}>Secretaria</div>
          <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>Gestão Eclesiástica</div>
        </div>

        {NAV_ITEMS.map((group) => (
          <div key={group.section} style={{ padding: "0 0.75rem", marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: "#aaa", textTransform: "uppercase", letterSpacing: "0.08em", padding: "0 0.5rem", marginBottom: 4 }}>
              {group.section}
            </div>
            {group.items.map((item) => (
              <div key={item.label} style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "7px 10px", borderRadius: 8, fontSize: 13,
                color: item.active ? "#1a1a1a" : "#666",
                fontWeight: item.active ? 500 : 400,
                background: item.active ? "white" : "transparent",
                border: item.active ? "0.5px solid #e5e5e5" : "0.5px solid transparent",
                cursor: "pointer", marginBottom: 2,
              }}>
                <i className={`ti ${item.icon}`} style={{ fontSize: 16, flexShrink: 0 }} aria-hidden="true" />
                {item.label}
              </div>
            ))}
          </div>
        ))}

        <div style={{ flex: 1 }} />
        <div style={{ padding: "0 0.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", fontSize: 13, color: "#666", cursor: "pointer" }}>
            <i className="ti ti-settings" style={{ fontSize: 16 }} aria-hidden="true" />
            Configurações
          </div>
        </div>
      </nav>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Topbar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 1.5rem", borderBottom: "0.5px solid #e5e5e5", flexShrink: 0 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 500 }}>Nova decisão por Cristo</div>
            <div style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>Decisões › Cadastrar</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" onClick={handleCancel} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, fontSize: 13, cursor: "pointer", border: "0.5px solid #ccc", background: "transparent", fontFamily: "inherit" }}>
              <i className="ti ti-x" style={{ fontSize: 15 }} aria-hidden="true" /> Cancelar
            </button>
            <button type="button" onClick={handleSave} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, fontSize: 13, cursor: "pointer", border: "none", background: "#1a1a1a", color: "white", fontFamily: "inherit" }}>
              <i className="ti ti-check" style={{ fontSize: 15 }} aria-hidden="true" /> Salvar decisão
            </button>
          </div>
        </div>

        {/* Form */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1.25rem 1.5rem" }}>

          {/* Card info */}
          <div style={{ background: "#f7f7f5", borderRadius: 8, padding: "0.75rem 1rem", marginBottom: 24, display: "flex", alignItems: "flex-start", gap: 10, fontSize: 12, color: "#666", lineHeight: 1.5 }}>
            <i className="ti ti-info-circle" style={{ fontSize: 16, color: "#378ADD", flexShrink: 0, marginTop: 1 }} aria-hidden="true" />
            <span>Registre aqui cada pessoa que tomou uma decisão por Cristo. Esses dados alimentam o histórico pastoral e o controle de discipulado e batismo.</span>
          </div>

          {/* Identificação */}
          <div style={{ marginBottom: 24 }}>
            <SectionTitle icon="ti-user">Identificação da pessoa</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Nome completo" required span2>
                <input style={inputStyle} type="text" placeholder="Ex.: Maria da Silva Oliveira" value={form.nome} onChange={set("nome")} />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Data de nascimento">
                <input style={inputStyle} type="date" value={form.nascimento} onChange={set("nascimento")} />
              </Field>
              <Field label="Celular">
                <input style={inputStyle} type="tel" placeholder="(00) 90000-0000" value={form.celular} onChange={set("celular")} maxLength={16} />
              </Field>
              <Field label="E-mail">
                <input style={inputStyle} type="email" placeholder="email@exemplo.com" value={form.email} onChange={set("email")} />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Field label="Bairro / Cidade">
                <input style={inputStyle} type="text" placeholder="Ex.: Centro — Quixeramobim" value={form.bairro} onChange={set("bairro")} />
              </Field>
              <Field label="Como conheceu a igreja">
                <select style={selectStyle} value={form.comoConheceu} onChange={set("comoConheceu")}>
                  <option value="">Selecione</option>
                  {COMO_CONHECEU.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
            </div>
          </div>

          {/* Decisão */}
          <div style={{ marginBottom: 24 }}>
            <SectionTitle icon="ti-heart-handshake">Dados da decisão</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Data da decisão" required>
                <input style={inputStyle} type="date" value={form.dataDecisao} onChange={set("dataDecisao")} />
              </Field>
              <Field label="Tipo de decisão" required>
                <select style={selectStyle} value={form.tipoDecisao} onChange={set("tipoDecisao")}>
                  <option value="">Selecione</option>
                  {TIPOS_DECISAO.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Field label="Local da decisão" required>
                <select style={selectStyle} value={form.tipoLocal} onChange={set("tipoLocal")}>
                  <option value="">Selecione o tipo</option>
                  {TIPOS_LOCAL.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Nome do evento / célula">
                <input style={inputStyle} type="text" placeholder="Ex.: Célula Norte, Retiro de Jovens..." value={form.nomeEvento} onChange={set("nomeEvento")} />
              </Field>
            </div>
          </div>

          {/* Acompanhamento */}
          <div style={{ marginBottom: 24 }}>
            <SectionTitle icon="ti-user-check">Acompanhamento pastoral</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Quem acompanhou" required>
                <select style={selectStyle} value={form.acompanhou} onChange={set("acompanhou")}>
                  <option value="">Selecione</option>
                  {LIDERES.map((l) => <option key={l}>{l}</option>)}
                </select>
              </Field>
              <Field label="Encaminhamento pastoral">
                <select style={selectStyle} value={form.encaminhamento} onChange={set("encaminhamento")}>
                  <option value="">Selecione</option>
                  {ENCAMINHAMENTOS.map((e) => <option key={e}>{e}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Observações pastorais">
              <textarea
                style={{ ...inputStyle, minHeight: 80, lineHeight: 1.6, resize: "vertical" }}
                placeholder="Contexto da decisão, necessidades identificadas, situação familiar, pedidos de oração..."
                value={form.observacoes}
                onChange={set("observacoes")}
              />
            </Field>

            {/* Toggles */}
            <div style={{ marginTop: 16 }}>
              {[
                { field: "iniciouDiscipulado", label: "Iniciou discipulado", desc: "A pessoa começou ou foi inscrita em curso de discipulado", dateField: "dataDiscipulado", dateLabel: "Data de início do discipulado" },
                { field: "tornouSeMembro", label: "Tornou-se membro", desc: "A pessoa foi recebida como membro da igreja", dateField: "dataMembro", dateLabel: "Data de recepção como membro" },
                { field: "batizadoAguas", label: "Batizado nas águas", desc: "A pessoa já realizou o batismo por imersão", dateField: null },
              ].map(({ field, label, desc, dateField, dateLabel }) => (
                <div key={field}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "0.5px solid #f0f0f0" }}>
                    <div>
                      <div style={{ fontSize: 13 }}>{label}</div>
                      <div style={{ fontSize: 11, color: "#aaa" }}>{desc}</div>
                    </div>
                    <Toggle checked={form[field]} onChange={toggle(field)} label={label} />
                  </div>
                  {dateField && form[field] && (
                    <div style={{ padding: "10px 0", borderBottom: "0.5px solid #f0f0f0" }}>
                      <Field label={dateLabel}>
                        <input style={{ ...inputStyle, maxWidth: 200 }} type="date" value={form[dateField]} onChange={set(dateField)} />
                      </Field>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Status bar */}
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "0.6rem 1.5rem", background: "#f7f7f5",
          borderTop: "0.5px solid #e5e5e5", fontSize: 12, flexShrink: 0,
          color: status.type === "error" ? "#e24b4a" : status.type === "success" ? "#3b6d11" : "#aaa",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: status.type === "error" ? "#e24b4a" : "#3b6d11", display: "inline-block", flexShrink: 0 }} />
          {status.msg}
        </div>

      </div>
    </div>
  );
}
