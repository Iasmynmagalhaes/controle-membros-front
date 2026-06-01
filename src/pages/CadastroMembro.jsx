import { useState } from "react";

const NAV_ITEMS = [
  {
    section: "Principal",
    items: [
      { icon: "ti-layout-dashboard", label: "Dashboard" },
      { icon: "ti-users", label: "Membros", active: true },
      { icon: "ti-heart-handshake", label: "Decisões" },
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

const FORMAS_INGRESSO = ["Batismo", "Aclamação", "Transferência", "Restauração"];

const MINISTERIOS = [
  "Nenhum",
  "Louvor e adoração",
  "Intercessão",
  "Evangelismo",
  "Infantil",
  "Jovens",
  "Comunicação",
  "Recepção",
];

const CELULAS = [
  "Nenhuma",
  "Célula Centro",
  "Célula Norte",
  "Célula Sul",
  "Célula Jovens",
];

function maskCPF(v) {
  return v
    .replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function maskPhone(v) {
  v = v.replace(/\D/g, "");
  if (v.length <= 10) return v.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
  return v.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
}

function maskCEP(v) {
  return v.replace(/\D/g, "").replace(/(\d{5})(\d)/, "$1-$2");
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

const inputStyle = {
  width: "100%",
  padding: "7px 10px",
  border: "0.5px solid #ccc",
  borderRadius: 8,
  fontSize: 13,
  background: "transparent",
  color: "inherit",
  fontFamily: "inherit",
  outline: "none",
  boxSizing: "border-box",
};

const selectStyle = {
  ...inputStyle,
  appearance: "none",
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 10px center",
  paddingRight: 28,
};

function SectionTitle({ icon, children }) {
  return (
    <div
      style={{
        fontSize: 11,
        fontWeight: 500,
        color: "#888",
        textTransform: "uppercase",
        letterSpacing: "0.07em",
        marginBottom: 12,
        paddingBottom: 8,
        borderBottom: "0.5px solid #e5e5e5",
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      <i className={`ti ${icon}`} style={{ fontSize: 14 }} aria-hidden="true" />
      {children}
    </div>
  );
}

export default function CadastroMembro({ onSave }) {
  const [form, setForm] = useState({
    nomeCompleto: "",
    dataNasc: "",
    sexo: "",
    estCivil: "",
    cpf: "",
    rg: "",
    escolaridade: "",
    profissao: "",
    celular: "",
    telefoneFixo: "",
    email: "",
    cep: "",
    bairro: "",
    logradouro: "",
    numero: "",
    complemento: "",
    cidade: "",
    tipoMembro: "",
    dataIngresso: "",
    formaIngresso: "Batismo",
    ministerio: "",
    celula: "",
    aceitouJesus: false,
    batizadoAguas: false,
    batizadoEspirito: false,
    observacoes: "",
  });

  const [status, setStatus] = useState({ msg: "Preencha os campos obrigatórios para salvar", type: "neutral" });

  const set = (field) => (e) => {
    let value = e.target ? e.target.value : e;
    if (field === "cpf") value = maskCPF(value);
    if (field === "celular") value = maskPhone(value);
    if (field === "telefoneFixo") value = maskPhone(value);
    if (field === "cep") value = maskCEP(value);
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggle = (field) => (val) => setForm((prev) => ({ ...prev, [field]: val }));

  const handleSave = () => {
    const missing = [];
    if (!form.nomeCompleto.trim()) missing.push("nome");
    if (!form.dataNasc) missing.push("data de nascimento");
    if (!form.sexo) missing.push("sexo");
    if (!form.tipoMembro) missing.push("tipo de membro");
    if (!form.celular.trim()) missing.push("celular");

    if (missing.length) {
      setStatus({ msg: "Campos obrigatórios: " + missing.join(", "), type: "error" });
      return;
    }

    setStatus({ msg: `✓ Membro "${form.nomeCompleto}" salvo com sucesso!`, type: "success" });
    if (onSave) onSave(form);
  };

  const handleCancel = () => {
    setForm({
      nomeCompleto: "", dataNasc: "", sexo: "", estCivil: "", cpf: "", rg: "",
      escolaridade: "", profissao: "", celular: "", telefoneFixo: "", email: "",
      cep: "", bairro: "", logradouro: "", numero: "", complemento: "", cidade: "",
      tipoMembro: "", dataIngresso: "", formaIngresso: "Batismo", ministerio: "",
      celula: "", aceitouJesus: false, batizadoAguas: false, batizadoEspirito: false,
      observacoes: "",
    });
    setStatus({ msg: "Preencha os campos obrigatórios para salvar", type: "neutral" });
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif", fontSize: 14 }}>

      {/* Sidebar */}
      <nav style={{
        width: 220,
        flexShrink: 0,
        background: "#f7f7f5",
        borderRight: "0.5px solid #e5e5e5",
        padding: "1.25rem 0",
        display: "flex",
        flexDirection: "column",
      }}>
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
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 10px",
                  borderRadius: 8,
                  fontSize: 13,
                  color: item.active ? "#1a1a1a" : "#666",
                  fontWeight: item.active ? 500 : 400,
                  background: item.active ? "white" : "transparent",
                  border: item.active ? "0.5px solid #e5e5e5" : "0.5px solid transparent",
                  cursor: "pointer",
                  marginBottom: 2,
                }}
              >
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
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 1.5rem",
          borderBottom: "0.5px solid #e5e5e5",
          flexShrink: 0,
        }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 500 }}>Novo membro</div>
            <div style={{ fontSize: 12, color: "#aaa", marginTop: 2 }}>Membros › Cadastrar</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              onClick={handleCancel}
              style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, fontSize: 13, cursor: "pointer", border: "0.5px solid #ccc", background: "transparent", fontFamily: "inherit" }}
            >
              <i className="ti ti-x" style={{ fontSize: 15 }} aria-hidden="true" /> Cancelar
            </button>
            <button
              type="button"
              onClick={handleSave}
              style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, fontSize: 13, cursor: "pointer", border: "none", background: "#1a1a1a", color: "white", fontFamily: "inherit" }}
            >
              <i className="ti ti-check" style={{ fontSize: 15 }} aria-hidden="true" /> Salvar membro
            </button>
          </div>
        </div>

        {/* Form body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1.25rem 1.5rem" }}>

          {/* Foto e status */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: "50%",
                  background: "#f0f0ee", border: "0.5px solid #ccc",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, color: "#aaa", flexShrink: 0,
                }}>
                  <i className="ti ti-user-circle" aria-hidden="true" />
                </div>
                <div>
                  <button type="button" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 10px", borderRadius: 8, fontSize: 12, border: "0.5px solid #ccc", background: "transparent", cursor: "pointer", marginBottom: 4, fontFamily: "inherit" }}>
                    <i className="ti ti-upload" style={{ fontSize: 14 }} aria-hidden="true" /> Foto
                  </button>
                  <div style={{ fontSize: 11, color: "#aaa", lineHeight: 1.5 }}>JPG ou PNG, máx. 2MB<br />Recomendado: 200×200px</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 12, color: "#666" }}>Status:</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", borderRadius: 99, fontSize: 11, fontWeight: 500, background: "#EAF3DE", color: "#27500A" }}>
                  Ativo
                </span>
              </div>
            </div>
          </div>

          {/* Dados pessoais */}
          <div style={{ marginBottom: 24 }}>
            <SectionTitle icon="ti-id-badge">Dados pessoais</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Nome completo" required span2>
                <input style={inputStyle} type="text" placeholder="Ex.: Maria Silva Oliveira" value={form.nomeCompleto} onChange={set("nomeCompleto")} />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Data de nascimento" required>
                <input style={inputStyle} type="date" value={form.dataNasc} onChange={set("dataNasc")} />
              </Field>
              <Field label="Sexo" required>
                <select style={selectStyle} value={form.sexo} onChange={set("sexo")}>
                  <option value="">Selecione</option>
                  <option>Feminino</option>
                  <option>Masculino</option>
                  <option>Prefiro não informar</option>
                </select>
              </Field>
              <Field label="Estado civil">
                <select style={selectStyle} value={form.estCivil} onChange={set("estCivil")}>
                  <option value="">Selecione</option>
                  <option>Solteiro(a)</option>
                  <option>Casado(a)</option>
                  <option>Divorciado(a)</option>
                  <option>Viúvo(a)</option>
                </select>
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="CPF">
                <input style={inputStyle} type="text" placeholder="000.000.000-00" value={form.cpf} onChange={set("cpf")} maxLength={14} />
              </Field>
              <Field label="RG">
                <input style={inputStyle} type="text" placeholder="00.000.000-0" value={form.rg} onChange={set("rg")} />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Field label="Escolaridade">
                <select style={selectStyle} value={form.escolaridade} onChange={set("escolaridade")}>
                  <option value="">Selecione</option>
                  <option>Fundamental</option>
                  <option>Médio</option>
                  <option>Superior incompleto</option>
                  <option>Superior completo</option>
                  <option>Pós-graduação</option>
                </select>
              </Field>
              <Field label="Profissão">
                <input style={inputStyle} type="text" placeholder="Ex.: Professora" value={form.profissao} onChange={set("profissao")} />
              </Field>
            </div>
          </div>

          {/* Contato */}
          <div style={{ marginBottom: 24 }}>
            <SectionTitle icon="ti-phone">Contato</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Celular" required>
                <input style={inputStyle} type="tel" placeholder="(00) 90000-0000" value={form.celular} onChange={set("celular")} maxLength={16} />
              </Field>
              <Field label="Telefone fixo">
                <input style={inputStyle} type="tel" placeholder="(00) 0000-0000" value={form.telefoneFixo} onChange={set("telefoneFixo")} />
              </Field>
            </div>
            <Field label="E-mail">
              <input style={inputStyle} type="email" placeholder="email@exemplo.com" value={form.email} onChange={set("email")} />
            </Field>
          </div>

          {/* Endereço */}
          <div style={{ marginBottom: 24 }}>
            <SectionTitle icon="ti-map-pin">Endereço</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="CEP">
                <input style={inputStyle} type="text" placeholder="00000-000" value={form.cep} onChange={set("cep")} maxLength={9} />
              </Field>
              <Field label="Bairro">
                <input style={inputStyle} type="text" placeholder="Bairro" value={form.bairro} onChange={set("bairro")} />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Logradouro">
                <input style={inputStyle} type="text" placeholder="Rua, Avenida..." value={form.logradouro} onChange={set("logradouro")} />
              </Field>
              <Field label="Número">
                <input style={inputStyle} type="text" placeholder="Nº" value={form.numero} onChange={set("numero")} />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Field label="Complemento">
                <input style={inputStyle} type="text" placeholder="Apto, bloco..." value={form.complemento} onChange={set("complemento")} />
              </Field>
              <Field label="Cidade / Estado">
                <input style={inputStyle} type="text" placeholder="Quixeramobim / CE" value={form.cidade} onChange={set("cidade")} />
              </Field>
            </div>
          </div>

          {/* Vida eclesiástica */}
          <div style={{ marginBottom: 24 }}>
            <SectionTitle icon="ti-building-church">Vida eclesiástica</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <Field label="Tipo de membro" required>
                <select style={selectStyle} value={form.tipoMembro} onChange={set("tipoMembro")}>
                  <option value="">Selecione</option>
                  <option>Membro ativo</option>
                  <option>Membro congregado</option>
                  <option>Visitante frequente</option>
                  <option>Transferência</option>
                </select>
              </Field>
              <Field label="Data de ingresso">
                <input style={inputStyle} type="date" value={form.dataIngresso} onChange={set("dataIngresso")} />
              </Field>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 12, color: "#666", fontWeight: 500, display: "block", marginBottom: 6 }}>Forma de ingresso</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {FORMAS_INGRESSO.map((f) => (
                  <label
                    key={f}
                    style={{
                      display: "flex", alignItems: "center", gap: 6,
                      padding: "6px 12px", borderRadius: 99, fontSize: 12, cursor: "pointer",
                      border: form.formaIngresso === f ? "0.5px solid #999" : "0.5px solid #ddd",
                      background: form.formaIngresso === f ? "#f0f0ee" : "transparent",
                      color: form.formaIngresso === f ? "#1a1a1a" : "#666",
                      fontWeight: form.formaIngresso === f ? 500 : 400,
                    }}
                  >
                    <input
                      type="radio"
                      name="formaIngresso"
                      value={f}
                      checked={form.formaIngresso === f}
                      onChange={() => setForm((prev) => ({ ...prev, formaIngresso: f }))}
                      style={{ accentColor: "#1a1a1a" }}
                    />
                    {f}
                  </label>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              <Field label="Ministério principal">
                <select style={selectStyle} value={form.ministerio} onChange={set("ministerio")}>
                  {MINISTERIOS.map((m) => <option key={m}>{m}</option>)}
                </select>
              </Field>
              <Field label="Célula / Pequeno grupo">
                <select style={selectStyle} value={form.celula} onChange={set("celula")}>
                  {CELULAS.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
            </div>

            {[
              { field: "aceitouJesus", label: "Aceitou Jesus", desc: "Registra decisão por Cristo" },
              { field: "batizadoAguas", label: "Batizado nas águas", desc: "Batismo por imersão realizado" },
              { field: "batizadoEspirito", label: "Batizado no Espírito", desc: "Batismo no Espírito Santo" },
            ].map(({ field, label, desc }) => (
              <div key={field} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "0.5px solid #f0f0f0" }}>
                <div>
                  <div style={{ fontSize: 13 }}>{label}</div>
                  <div style={{ fontSize: 11, color: "#aaa" }}>{desc}</div>
                </div>
                <Toggle checked={form[field]} onChange={toggle(field)} label={label} />
              </div>
            ))}
          </div>

          {/* Observações */}
          <div style={{ marginBottom: 24 }}>
            <SectionTitle icon="ti-notes">Observações pastorais</SectionTitle>
            <Field label="Anotações internas">
              <textarea
                style={{ ...inputStyle, minHeight: 80, lineHeight: 1.6, resize: "vertical" }}
                placeholder="Informações relevantes para o acompanhamento pastoral (visível apenas para a liderança)..."
                value={form.observacoes}
                onChange={set("observacoes")}
              />
            </Field>
          </div>

        </div>

        {/* Status bar */}
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "0.6rem 1.5rem",
          background: "#f7f7f5",
          borderTop: "0.5px solid #e5e5e5",
          fontSize: 12,
          color: status.type === "error" ? "#e24b4a" : status.type === "success" ? "#3b6d11" : "#aaa",
          flexShrink: 0,
        }}>
          {status.type === "neutral" && (
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#3b6d11", flexShrink: 0, display: "inline-block" }} />
          )}
          {status.msg}
        </div>

      </div>
    </div>
  );
}
