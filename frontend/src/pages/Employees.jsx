import { useEffect, useMemo, useState } from 'react';
import { Search, Plus, Pencil, Trash2, ChevronLeft, ChevronRight, X, Users } from 'lucide-react';
import api, { getApiError } from '../services/api';
import { useAuth } from '../context/AuthContext';

const emptyForm = { employeeId:'', firstName:'', lastName:'', email:'', phone:'', department:'', designation:'', salary:'', joiningDate:'', status:'ACTIVE' };
export default function Employees() {
  const { user } = useAuth();
  const [items,setItems] = useState([]), [departments,setDepartments] = useState([]);
  const [search,setSearch] = useState(''), [status,setStatus] = useState(''), [department,setDepartment] = useState('');
  const [page,setPage] = useState(1), [pages,setPages] = useState(1), [total,setTotal] = useState(0);
  const [modal,setModal] = useState(false), [editing,setEditing] = useState(null), [form,setForm] = useState(emptyForm);
  const [error,setError] = useState(''), [busy,setBusy] = useState(false);
  const canEdit = ['ADMIN','HR'].includes(user?.role);
  const canDelete = user?.role === 'ADMIN';

  async function load() {
    try {
      const [employeeResponse,departmentResponse] = await Promise.all([
        api.get('/employees',{params:{page,limit:8,search,status,department}}),
        api.get('/departments')
      ]);
      setItems(employeeResponse.data.items); setPages(employeeResponse.data.pagination.pages || 1); setTotal(employeeResponse.data.pagination.total);
      setDepartments(departmentResponse.data.data.filter(d=>d.isActive));
    } catch(err) { setError(getApiError(err)); }
  }
  useEffect(()=>{load();},[page,search,status,department]);
  const heading = useMemo(()=>editing?'Edit employee':'Add employee',[editing]);

  function openCreate(){setEditing(null);setForm(emptyForm);setError('');setModal(true);}
  function openEdit(item){setEditing(item._id);setForm({...item,department:item.department?._id || '',joiningDate:item.joiningDate?.slice(0,10),salary:String(item.salary)});setError('');setModal(true);}
  async function save(e){
    e.preventDefault();setBusy(true);setError('');
    try {
      const payload={...form,salary:Number(form.salary)};
      if(editing) await api.put(`/employees/${editing}`,payload); else await api.post('/employees',payload);
      setModal(false);await load();
    } catch(err){setError(getApiError(err));} finally{setBusy(false);}
  }
  async function remove(item){
    if(!window.confirm(`Delete ${item.firstName} ${item.lastName}?`))return;
    try{await api.delete(`/employees/${item._id}`);await load();}catch(err){setError(getApiError(err));}
  }

  return <div>
    <div className="page-heading"><div><span className="eyebrow">PEOPLE DIRECTORY</span><h1>Employees</h1><p>Manage your people, roles and employee information.</p></div>{canEdit&&<button className="primary-button" onClick={openCreate}><Plus size={17}/> Add employee</button>}</div>
    {error&&!modal&&<div className="alert-error">{error}</div>}
    <section className="content-card table-card">
      <div className="table-toolbar"><div className="search-box"><Search size={17}/><input placeholder="Search name, email or ID…" value={search} onChange={e=>{setPage(1);setSearch(e.target.value)}}/></div><select value={department} onChange={e=>{setPage(1);setDepartment(e.target.value)}}><option value="">All departments</option>{departments.map(d=><option key={d._id} value={d._id}>{d.name}</option>)}</select><select value={status} onChange={e=>{setPage(1);setStatus(e.target.value)}}><option value="">All statuses</option><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option><option value="ON_LEAVE">On leave</option></select></div>
      <div className="table-scroll"><table><thead><tr><th>EMPLOYEE</th><th>EMPLOYEE ID</th><th>DEPARTMENT</th><th>DESIGNATION</th><th>STATUS</th><th>JOINED</th><th>ACTIONS</th></tr></thead><tbody>
        {items.map(item=><tr key={item._id}><td><div className="employee-cell"><div className="avatar table-avatar">{item.firstName[0]}{item.lastName[0]}</div><div><strong>{item.firstName} {item.lastName}</strong><span>{item.email}</span></div></div></td><td className="mono">{item.employeeId}</td><td>{item.department?.name || '—'}</td><td>{item.designation}</td><td><span className={`status-pill ${item.status.toLowerCase()}`}>{item.status.replace('_',' ')}</span></td><td>{new Date(item.joiningDate).toLocaleDateString()}</td><td><div className="action-buttons">{canEdit&&<button title="Edit" onClick={()=>openEdit(item)}><Pencil size={16}/></button>}{canDelete&&<button title="Delete" className="danger-icon" onClick={()=>remove(item)}><Trash2 size={16}/></button>}</div></td></tr>)}
        {!items.length&&<tr><td colSpan="7"><div className="empty-state"><Users size={28}/><strong>No employees found</strong><span>Try changing your filters or add a new employee.</span></div></td></tr>}
      </tbody></table></div>
      <div className="table-footer"><span>Showing {items.length?((page-1)*8+1):0}–{Math.min(page*8,total)} of {total} employees</span><div className="pagination"><button disabled={page<=1} onClick={()=>setPage(p=>p-1)}><ChevronLeft size={16}/></button><span>Page {page} of {pages}</span><button disabled={page>=pages} onClick={()=>setPage(p=>p+1)}><ChevronRight size={16}/></button></div></div>
    </section>
    {modal&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false)}}><form className="modal-card" onSubmit={save}><div className="modal-heading"><div><span className="eyebrow">EMPLOYEE RECORD</span><h2>{heading}</h2></div><button type="button" className="icon-button" onClick={()=>setModal(false)}><X/></button></div>
      {error&&<div className="alert-error">{error}</div>}
      <div className="form-grid">
        <label>Employee ID<input required value={form.employeeId} onChange={e=>setForm({...form,employeeId:e.target.value})} placeholder="WF-1001"/></label>
        <label>First name<input required value={form.firstName} onChange={e=>setForm({...form,firstName:e.target.value})}/></label>
        <label>Last name<input required value={form.lastName} onChange={e=>setForm({...form,lastName:e.target.value})}/></label>
        <label>Work email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
        <label>Phone<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label>
        <label>Department<select required value={form.department} onChange={e=>setForm({...form,department:e.target.value})}><option value="">Select department</option>{departments.map(d=><option key={d._id} value={d._id}>{d.name}</option>)}</select></label>
        <label>Designation<input required value={form.designation} onChange={e=>setForm({...form,designation:e.target.value})}/></label>
        <label>Annual salary (₹)<input required type="number" min="0" value={form.salary} onChange={e=>setForm({...form,salary:e.target.value})}/></label>
        <label>Joining date<input required type="date" value={form.joiningDate} onChange={e=>setForm({...form,joiningDate:e.target.value})}/></label>
        <label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option><option value="ON_LEAVE">On leave</option></select></label>
      </div><div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setModal(false)}>Cancel</button><button className="primary-button" disabled={busy}>{busy?'Saving…':'Save employee'}</button></div>
    </form></div>}
  </div>;
}
