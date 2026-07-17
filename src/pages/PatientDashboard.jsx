import React, { useState } from 'react';
import { Upload, FileText, Activity, ShieldCheck, List, CheckCircle, XCircle, File } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

/* ── Light-blue theme tokens ── */
const T = {
  card:    { background:'#ffffff', border:'1px solid #d0e3fa', borderRadius:14, boxShadow:'0 1px 4px rgba(29,111,219,0.06)', overflow:'hidden' },
  thead:   { borderBottom:'1px solid #d0e3fa', background:'#f0f7ff' },
  thTd:    { padding:'10px 20px', textAlign:'left', fontSize:13 },
  th:      { fontWeight:600, color:'#4a6282' },
  td:      { color:'#0d1b2a' },
  tdMuted: { color:'#4a6282' },
  trHover: '#f5f9ff',
  badge: {
    blue:   { background:'#dbeafe', color:'#1e40af', borderRadius:99, padding:'2px 10px', fontSize:11, fontWeight:600, display:'inline-block' },
    green:  { background:'#d1fae5', color:'#065f46', borderRadius:99, padding:'2px 10px', fontSize:11, fontWeight:600, display:'inline-block' },
    amber:  { background:'#fef3c7', color:'#92400e', borderRadius:99, padding:'2px 10px', fontSize:11, fontWeight:600, display:'inline-block' },
    red:    { background:'#fee2e2', color:'#991b1b', borderRadius:99, padding:'2px 10px', fontSize:11, fontWeight:600, display:'inline-block' },
    purple: { background:'#ede9fe', color:'#5b21b6', borderRadius:99, padding:'2px 10px', fontSize:11, fontWeight:600, display:'inline-block' },
    gray:   { background:'#f1f5f9', color:'#475569', borderRadius:99, padding:'2px 10px', fontSize:11, fontWeight:600, display:'inline-block' },
  },
  btn: {
    primary: { background:'#1d6fdb', color:'#fff', border:'none', borderRadius:7, padding:'6px 14px', fontSize:12, fontWeight:600, cursor:'pointer' },
    success: { background:'#059669', color:'#fff', border:'none', borderRadius:7, padding:'6px 14px', fontSize:12, fontWeight:600, cursor:'pointer' },
    danger:  { background:'#fee2e2', color:'#991b1b', border:'1px solid #fca5a5', borderRadius:7, padding:'6px 14px', fontSize:12, fontWeight:600, cursor:'pointer' },
  },
};

export default function PatientDashboard({ address, profile }) {
  const [activeTab, setActiveTab]           = useState('overview');
  const [isUploading, setIsUploading]       = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [records, setRecords] = useState([
    { id:1, name:'Blood Test Results', date:'2026-04-12', hash:'QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco', type:'PDF',  size:'1.2 MB' },
    { id:2, name:'MRI Scan – Chest',   date:'2026-03-28', hash:'QmPZ9gcCEpqKTo6aq61g2nXGUhM4iCons3z4N49aK8uToJ', type:'JPEG', size:'5.4 MB' },
    { id:3, name:'ECG Report',         date:'2026-02-14', hash:'QmT5NvUtoM5nWFfrDS4TIN1ggHoMN6GP2tBZ3kPRm36sAN', type:'PDF',  size:'0.8 MB' },
  ]);

  const [doctors, setDoctors] = useState([
    { id:'0x123...abc', name:'Dr. Sarah Jenkins', spec:'Cardiology',       access:true  },
    { id:'0x456...def', name:'Dr. Mark Rolo',     spec:'Neurology',        access:false },
    { id:'0x789...ghi', name:'Dr. Emily Chen',    spec:'General Practice', access:true  },
    { id:'0xabc...xyz', name:'Dr. Alan Grant',    spec:'Orthopedics',      access:false },
  ]);

  const [logs, setLogs] = useState([
    { id:101, action:'Access Granted',  target:'Dr. Sarah Jenkins',              date:'2026-04-15 14:32', hash:'0xaa...12b' },
    { id:102, action:'Record Uploaded', target:'Blood Test Results',             date:'2026-04-12 09:15', hash:'0xbb...55c' },
    { id:103, action:'Record Viewed',   target:'Dr. Emily Chen via Smart Contract', date:'2026-04-10 11:20', hash:'0xcc...99e' },
    { id:104, action:'Access Revoked',  target:'Dr. Mark Rolo',                  date:'2026-03-30 08:00', hash:'0xdd...44f' },
  ]);

  const navItems = [
    { id:'overview', label:'Dashboard Overview', icon:Activity    },
    { id:'upload',   label:'Upload Records',      icon:Upload      },
    { id:'records',  label:'Medical Records',     icon:FileText    },
    { id:'access',   label:'Manage Access',       icon:ShieldCheck },
    { id:'logs',     label:'Activity Logs',       icon:List        },
  ];

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsUploading(true); setUploadProgress(0);
    const iv = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(iv);
          setIsUploading(false);
          const rec = { id:Date.now(), name:file.name, date:new Date().toISOString().split('T')[0],
            hash:'Qm'+Math.random().toString(36).substring(2,15)+Math.random().toString(36).substring(2,10),
            type:(file.type.split('/')[1]||'FILE').toUpperCase(), size:(file.size/1024/1024).toFixed(2)+' MB' };
          setRecords(p => [rec, ...p]);
          setLogs(p => [{ id:Date.now(), action:'Record Uploaded', target:file.name, date:new Date().toLocaleString(), hash:'0x'+Math.random().toString(16).substr(2,8) }, ...p]);
          return 100;
        }
        return prev + 20;
      });
    }, 400);
  };

  const toggleAccess = (docId) => {
    setDoctors(prev => prev.map(d => {
      if (d.id !== docId) return d;
      const ns = !d.access;
      setLogs(l => [{ id:Date.now(), action: ns?'Access Granted':'Access Revoked', target:d.name, date:new Date().toLocaleString(), hash:'0x'+Math.random().toString(16).substr(2,8) }, ...l]);
      return { ...d, access:ns };
    }));
  };

  /* ── Table helpers ── */
  const Table = ({ headers, children }) => (
    <div style={T.card}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
        <thead style={T.thead}>
          <tr>{headers.map(h => <th key={h} style={{ ...T.thTd, ...T.th }}>{h}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );

  const Tr = ({ children }) => {
    const [hov, setHov] = useState(false);
    return (
      <tr style={{ borderBottom:'1px solid #e8f0fe', background: hov ? T.trHover : '#fff' }}
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
        {children}
      </tr>
    );
  };

  const Td = ({ children, muted, mono }) => (
    <td style={{ ...T.thTd, ...(muted ? T.tdMuted : T.td), fontFamily: mono ? 'monospace' : 'inherit', fontSize: mono ? 11 : 13 }}>
      {children}
    </td>
  );

  const PageTitle = ({ title, sub }) => (
    <div style={{ marginBottom:20 }}>
      <h2 style={{ fontSize:18, fontWeight:700, color:'#0d1b2a', margin:0 }}>{title}</h2>
      {sub && <p style={{ fontSize:12, color:'#4a6282', margin:'4px 0 0' }}>{sub}</p>}
    </div>
  );

  const actionBadge = (action) => {
    if (action.includes('Granted') || action.includes('Uploaded') || action.includes('Viewed')) return T.badge.green;
    if (action.includes('Revoked')) return T.badge.red;
    return T.badge.blue;
  };

  const renderTab = () => {
    switch (activeTab) {

      case 'overview':
        return (
          <div>
            <PageTitle title="Patient Overview" sub="Summary of your medical data and access control" />
            <Table headers={['Metric', 'Value', 'Status']}>
              {[
                { label:'Total Records',       value:records.length,                    badge:'blue',   tag:'Stored on IPFS'   },
                { label:'Doctors with Access', value:doctors.filter(d=>d.access).length, badge:'green',  tag:'Access Granted'   },
                { label:'Doctors Revoked',     value:doctors.filter(d=>!d.access).length,badge:'red',    tag:'No Access'        },
                { label:'Total Log Events',    value:logs.length,                        badge:'purple', tag:'Blockchain Logged' },
                { label:'Last Activity',       value:logs[0]?.action || '—',             badge:'amber',  tag:logs[0]?.date||'—' },
              ].map(row => (
                <Tr key={row.label}>
                  <Td muted>{row.label}</Td>
                  <Td><strong style={{ fontSize: typeof row.value === 'number' ? 16 : 13 }}>{row.value}</strong></Td>
                  <Td><span style={T.badge[row.badge]}>{row.tag}</span></Td>
                </Tr>
              ))}
            </Table>

            <div style={{ marginTop:24 }}>
              <h3 style={{ fontSize:14, fontWeight:600, color:'#0d1b2a', marginBottom:12 }}>Recent Activity (Blockchain Sync)</h3>
              <Table headers={['#','Action','Target','Date & Time','Tx Hash']}>
                {logs.slice(0,4).map((log,i) => (
                  <Tr key={log.id}>
                    <Td muted>{i+1}</Td>
                    <Td><span style={actionBadge(log.action)}>{log.action}</span></Td>
                    <Td muted>{log.target}</Td>
                    <Td muted>{log.date}</Td>
                    <Td mono muted>{log.hash}</Td>
                  </Tr>
                ))}
              </Table>
            </div>
          </div>
        );

      case 'upload':
        return (
          <div>
            <PageTitle title="Upload Medical Records" sub="Files are encrypted and deployed to IPFS securely" />
            <div style={{ ...T.card, padding:40, textAlign:'center', position:'relative', border:'2px dashed #a5c8fa', borderRadius:14, background:'#f8fbff', cursor:'pointer' }}>
              <input type="file" onChange={handleUpload} disabled={isUploading}
                style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0, cursor:'pointer', zIndex:10 }} />
              <Upload style={{ width:36, height:36, color:'#1d6fdb', margin:'0 auto 12px' }} />
              <h3 style={{ fontSize:15, fontWeight:600, color:'#0d1b2a', margin:'0 0 6px' }}>Click to Browse or Drag & Drop</h3>
              <p style={{ fontSize:12, color:'#4a6282', margin:0 }}>Supports PDF, JPG, PNG — encrypted & stored on IPFS</p>
            </div>

            {isUploading && (
              <div style={{ ...T.card, padding:20, marginTop:16 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
                  <span style={{ fontSize:13, fontWeight:500, color:'#0d1b2a' }}>Encrypting & Deploying to IPFS…</span>
                  <span style={{ fontSize:13, fontWeight:700, color:'#1d6fdb' }}>{uploadProgress}%</span>
                </div>
                <div style={{ width:'100%', height:8, borderRadius:99, background:'#e8f0fe', overflow:'hidden' }}>
                  <div style={{ width:`${uploadProgress}%`, height:'100%', background:'#1d6fdb', transition:'width 0.3s', borderRadius:99 }} />
                </div>
              </div>
            )}
          </div>
        );

      case 'records':
        return (
          <div>
            <PageTitle title="My Medical Vault" sub="All your encrypted medical records stored on IPFS" />
            <Table headers={['#','File Name','Type','Size','Date Uploaded','IPFS CID','Action']}>
              {records.length === 0 && (
                <tr><td colSpan={7} style={{ padding:30, textAlign:'center', color:'#4a6282', fontStyle:'italic' }}>No records uploaded yet.</td></tr>
              )}
              {records.map((rec,i) => (
                <Tr key={rec.id}>
                  <Td muted>{i+1}</Td>
                  <Td>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <File style={{ width:14, height:14, color:'#1d6fdb', flexShrink:0 }} />
                      <strong>{rec.name}</strong>
                    </div>
                  </Td>
                  <Td><span style={T.badge.blue}>{rec.type}</span></Td>
                  <Td muted>{rec.size}</Td>
                  <Td muted>{rec.date}</Td>
                  <Td>
                    <span style={{ fontFamily:'monospace', fontSize:11, background:'#f0f7ff', padding:'2px 8px', borderRadius:6, color:'#4a6282', display:'inline-block', maxWidth:180, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }} title={rec.hash}>{rec.hash}</span>
                  </Td>
                  <Td>
                    <button style={{ ...T.btn.primary, fontSize:11, padding:'4px 10px' }}>Download</button>
                  </Td>
                </Tr>
              ))}
            </Table>
          </div>
        );

      case 'access':
        return (
          <div>
            <PageTitle title="Access Control" sub="Manage which doctors can decrypt your IPFS records" />
            <Table headers={['#','Doctor Name','Wallet ID','Specialty','Access Status','Action']}>
              {doctors.map((doc,i) => (
                <Tr key={doc.id}>
                  <Td muted>{i+1}</Td>
                  <Td><strong>{doc.name}</strong></Td>
                  <Td mono muted>{doc.id}</Td>
                  <Td muted>{doc.spec}</Td>
                  <Td>
                    <span style={doc.access ? T.badge.green : T.badge.gray}>
                      {doc.access ? '✓ Granted' : '✗ Revoked'}
                    </span>
                  </Td>
                  <Td>
                    <button onClick={() => toggleAccess(doc.id)} style={doc.access ? T.btn.danger : T.btn.success}>
                      {doc.access ? 'Revoke' : 'Grant'}
                    </button>
                  </Td>
                </Tr>
              ))}
            </Table>
          </div>
        );

      case 'logs':
        return (
          <div>
            <PageTitle title="Blockchain Activity Audit" sub="Immutable ledger of all data access and modifications" />
            <Table headers={['#','Action','Target','Date & Time','Transaction Hash']}>
              {logs.map((log,i) => (
                <Tr key={log.id}>
                  <Td muted>{i+1}</Td>
                  <Td><span style={actionBadge(log.action)}>{log.action}</span></Td>
                  <Td muted>{log.target}</Td>
                  <Td muted>{log.date}</Td>
                  <Td mono muted>{log.hash}</Td>
                </Tr>
              ))}
            </Table>
          </div>
        );

      default: return null;
    }
  };

  const TabContent = () => renderTab();

  return (
    <DashboardLayout role="patient" profile={profile} activeTab={activeTab} setActiveTab={setActiveTab} navigationItems={navItems}>
      <TabContent />
    </DashboardLayout>
  );
}
