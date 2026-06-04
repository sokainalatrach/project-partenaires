import React, { useState } from 'react';

// دالة مساعدة لتنسيق وتنظيف التاريخ (كتجيب غير YYYY-MM-DD)
const formatDate = (dateStr: string) => {
  if (!dateStr) return 'Non spécifiée';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toISOString().split('T')[0];
  } catch (e) {
    return dateStr;
  }
};

function App() {
  // لستة د الشركاء
  const [partenaires, setPartenaires] = useState<any[]>([
    { id: 1, nomPartenaire: 'Incubooster Corporate', typePartenaire: 'Incubateur National', contactNom: 'Amine El Alami', emailContact: 'a.alami@incubooster.com', telephoneContact: '0661XXXXXX', datePartenariat: '2026-01-12' }
  ]);

  // هاد الـ State هو لي كايتحكم واش الفورم يبان (true) ولا لا (false)
  const [showForm, setShowForm] = useState(false);

  // هاد الـ State كايجمع المعلومات لي كاتكتبي فـ الفورم الجديد
  const [newPartenaire, setNewPartenaire] = useState({
    nomPartenaire: '',
    typePartenaire: '',
    contactNom: '',
    emailContact: '',
    telephoneContact: '',
    datePartenariat: ''
  });

  const getTypePartenaireStyle = (type: string) => {
    const t = type || '';
    if (t.includes('Incubateur')) return { bg: '#FFF7ED', color: '#C2410C', border: '#FFEDD5' };
    if (t.includes('Investisseur')) return { bg: '#ECFDF5', color: '#047857', border: '#A7F3D0' };
    if (t.includes('École') || t.includes('Université')) return { bg: '#EFF6FF', color: '#1D4ED8', border: '#BFDBFE' };
    return { bg: '#F1F5F9', color: '#475569', border: '#E2E8F0' };
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setNewPartenaire({ ...newPartenaire, [e.target.name]: e.target.value });
  };

  // دالة إضافة شريك جديد للجدول
  const handleAddPartenaire = (e: React.FormEvent) => {
    e.preventDefault();
    const partenaireAvecId = { ...newPartenaire, id: partenaires.length + 1 };
    setPartenaires([...partenaires, partenaireAvecId]);

    // خوي الفورم وخبيه فاش نساليو
    setNewPartenaire({ nomPartenaire: '', typePartenaire: '', contactNom: '', emailContact: '', telephoneContact: '', datePartenariat: '' });
    setShowForm(false);
  };

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#F1F5F9', minHeight: '100vh', fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto', backgroundColor: 'white', padding: '35px', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05)' }}>

        {/* الهيدر والزر */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', borderBottom: '1px solid #F1F5F9', paddingBottom: '25px' }}>
          <div>
            <h2 style={{ color: '#032B88', margin: 0, fontSize: '26px', fontWeight: '800' }}> Gestion des Partenaires Écosystème</h2>
            <p style={{ color: '#64748B', margin: '5px 0 0 0', fontSize: '15px' }}>Suivi des conventions et incubateurs associés</p>
          </div>
          {/* هنا عطيناه الأمر باش يفتح الفورم فاش نكليكيو */}
          <button
            onClick={() => setShowForm(!showForm)}
            style={{ backgroundColor: showForm ? '#64748B' : '#F97316', color: 'white', padding: '12px 20px', borderRadius: '12px', fontWeight: '700', border: 'none', cursor: 'pointer', transition: 'all 0.3s' }}
          >
            {showForm ? '✖ Fermer' : '➕ Ajouter un Partenaire'}
          </button>
        </div>

        {/*  هادا هو الفورم الجديد لي غايبان فاش تكليكي على الزر */}
        {showForm && (
          <form onSubmit={handleAddPartenaire} style={{ backgroundColor: '#F8FAFC', padding: '25px', borderRadius: '16px', border: '1px solid #E2E8F0', marginBottom: '30px' }}>
            <h3 style={{ color: '#032B88', marginTop: 0, marginBottom: '20px' }}> Nouveau Partenaire</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#032B88', marginBottom: '5px' }}>Nom Structure*</label>
                <input name="nomPartenaire" value={newPartenaire.nomPartenaire} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} placeholder="Ex: Cadi Ayyad" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#032B88', marginBottom: '5px' }}>Type*</label>
                <select name="typePartenaire" value={newPartenaire.typePartenaire} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }}>
                  <option value="">Choisir...</option>
                  <option value="Incubateur National">Incubateur National</option>
                  <option value="Investisseur">Investisseur</option>
                  <option value="École / Université">École / Université</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#032B88', marginBottom: '5px' }}>Nom Contact*</label>
                <input name="contactNom" value={newPartenaire.contactNom} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} placeholder="Ex: Ahmed" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#032B88', marginBottom: '5px' }}>Email*</label>
                <input type="email" name="emailContact" value={newPartenaire.emailContact} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} placeholder="email@test.com" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#032B88', marginBottom: '5px' }}>Téléphone*</label>
                <input name="telephoneContact" value={newPartenaire.telephoneContact} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} placeholder="06XXXXXXXX" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: '#032B88', marginBottom: '5px' }}>Date d'association*</label>
                <input type="date" name="datePartenariat" value={newPartenaire.datePartenariat} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', boxSizing: 'border-box' }} />
              </div>
            </div>
            <button type="submit" style={{ backgroundColor: '#047857', color: 'white', padding: '10px 20px', borderRadius: '8px', border: 'none', fontWeight: '700', cursor: 'pointer' }}>
              Enregistrer le Partenaire
            </button>
          </form>
        )}

        {/* الجدول */}
        <div style={{ overflowX: 'auto', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '2px solid #E2E8F0' }}>
                <th style={{ padding: '15px 20px', color: '#032B88', fontWeight: '700' }}>Partenaire / Structure</th>
                <th style={{ padding: '15px 20px', color: '#032B88', fontWeight: '700' }}>Type</th>
                <th style={{ padding: '15px 20px', color: '#032B88', fontWeight: '700' }}>Contact Principal</th>
                <th style={{ padding: '15px 20px', color: '#032B88', fontWeight: '700' }}>Email & Tél</th>
                <th style={{ padding: '15px 20px', color: '#032B88', fontWeight: '700' }}>Date d'association</th>
              </tr>
            </thead>
            <tbody>
              {partenaires.map((p, index) => {
                const badge = getTypePartenaireStyle(p.typePartenaire);
                return (
                  <tr key={p.id || index} style={{ borderBottom: '1px solid #E2E8F0', backgroundColor: '#FFFFFF' }}>
                    <td style={{ padding: '16px 20px', fontWeight: '700', color: '#1E293B' }}>{p.nomPartenaire}</td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '600', backgroundColor: badge.bg, color: badge.color, padding: '5px 12px', borderRadius: '8px', border: `1px solid ${badge.border}` }}>
                        {p.typePartenaire}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px', color: '#475569', fontWeight: '600' }}>{p.contactNom}</td>
                    <td style={{ padding: '16px 20px', fontSize: '13px' }}>
                      <div> {p.emailContact}</div>
                      <div style={{ color: '#64748B', marginTop: '2px' }}> {p.telephoneContact}</div>
                    </td>
                    <td style={{ padding: '16px 20px', color: '#64748B', fontSize: '14px' }}>{formatDate(p.datePartenariat)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default App;