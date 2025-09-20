export const mockDb = {
orgs: [
{ id: 'acme', name: 'Acme Corp' },
{ id: 'zen', name: 'Zen Finance' }
],
documents: [
{ id: 'd1', orgId: 'acme', filename: 'Employee Handbook.pdf', size: '2.1 MB', status:'Indexed' },
{ id: 'd2', orgId: 'acme', filename: 'Vendor Contracts.docx', size: '420 KB', status:'Indexed' },
{ id: 'd3', orgId: 'zen', filename: 'Invoices Q2.zip', size: '5.4 MB', status:'Pending' },
],
chatSessions: [
{ id: 's1', orgId:'acme', title:'HR Policy Q&A' },
{ id: 's2', orgId:'zen', title:'Accounting Docs' },
]
}