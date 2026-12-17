import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Sprout,
  Users,
  History,
  Search,
  Filter,
  Plus,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Download,
  Trash2,
  Flag,
  UserX,
  Menu,
  X,
  RefreshCw,
  FileText,
  MapPin,
  Phone,
  Maximize2,
  Calendar,
  ShieldCheck,
  AlertCircle,
  Check,
  MoreHorizontal,
  Activity,
  Package,
  Wheat,
  Info,
  SlidersHorizontal
} from 'lucide-react';

// ============================================================================
// MOCK DATA: 30 Realistic Indian Farmers (Gujarat & Maharashtra)
// ============================================================================
const INITIAL_FARMERS = [
  { id: 'FPO-1001', name: 'Rajeshbhai Patel', village: 'Anand', district: 'Anand, GJ', phone: '+91 98251 44102', crop: 'Cotton', landAcres: 6.5, status: 'Verified', procurementLots: 4, lastUpdated: '2026-12-16T09:15:00Z' },
  { id: 'FPO-1002', name: 'Meenaben Solanki', village: 'Bharuch', district: 'Bharuch, GJ', phone: '+91 98252 33210', crop: 'Groundnut', landAcres: 4.2, status: 'Pending KYC', procurementLots: 1, lastUpdated: '2026-12-15T14:30:00Z' },
  { id: 'FPO-1003', name: 'Dineshbhai Parmar', village: 'Karjan', district: 'Vadodara, GJ', phone: '+91 98980 55421', crop: 'Cotton', landAcres: 12.0, status: 'Verified', procurementLots: 7, lastUpdated: '2026-12-16T11:20:00Z' },
  { id: 'FPO-1004', name: 'Sunita Deshmukh', village: 'Nashik', district: 'Nashik, MH', phone: '+91 97650 11234', crop: 'Onion', landAcres: 3.8, status: 'Flagged', procurementLots: 2, lastUpdated: '2026-12-14T16:45:00Z' },
  { id: 'FPO-1005', name: 'Hiteshbhai Chauhan', village: 'Padra', district: 'Vadodara, GJ', phone: '+91 99041 77890', crop: 'Wheat', landAcres: 8.5, status: 'Verified', procurementLots: 5, lastUpdated: '2026-12-15T10:10:00Z' },
  { id: 'FPO-1006', name: 'Kavita Jadhav', village: 'Sangli', district: 'Sangli, MH', phone: '+91 98220 66543', crop: 'Turmeric', landAcres: 5.0, status: 'Verified', procurementLots: 3, lastUpdated: '2026-12-13T12:00:00Z' },
  { id: 'FPO-1007', name: 'Maheshbhai Gohil', village: 'Dabhoi', district: 'Vadodara, GJ', phone: '+91 98791 22345', crop: 'Cotton', landAcres: 9.2, status: 'Pending KYC', procurementLots: 0, lastUpdated: '2026-12-16T08:05:00Z' },
  { id: 'FPO-1008', name: 'Prakash Kulkarni', village: 'Jalgaon', district: 'Jalgaon, MH', phone: '+91 94222 88901', crop: 'Cotton', landAcres: 7.4, status: 'Verified', procurementLots: 4, lastUpdated: '2026-12-12T15:20:00Z' },
  { id: 'FPO-1009', name: 'Bhavinaben Shah', village: 'Nadiad', district: 'Kheda, GJ', phone: '+91 98240 99112', crop: 'Wheat', landAcres: 3.0, status: 'Inactive', procurementLots: 0, lastUpdated: '2026-11-28T09:00:00Z' },
  { id: 'FPO-1010', name: 'Sanjaybhai Rathod', village: 'Rajkot', district: 'Rajkot, GJ', phone: '+91 99250 33456', crop: 'Groundnut', landAcres: 14.5, status: 'Verified', procurementLots: 9, lastUpdated: '2026-12-17T06:30:00Z' },
  { id: 'FPO-1011', name: 'Anjali Pawar', village: 'Lasalgaon', district: 'Nashik, MH', phone: '+91 98501 44567', crop: 'Onion', landAcres: 4.6, status: 'Pending KYC', procurementLots: 1, lastUpdated: '2026-12-15T17:10:00Z' },
  { id: 'FPO-1012', name: 'Kishorbhai Vaghela', village: 'Borsad', district: 'Anand, GJ', phone: '+91 97270 66789', crop: 'Wheat', landAcres: 6.0, status: 'Verified', procurementLots: 3, lastUpdated: '2026-12-14T11:40:00Z' },
  { id: 'FPO-1013', name: 'Ganesh Shinde', village: 'Satara', district: 'Satara, MH', phone: '+91 98231 55678', crop: 'Turmeric', landAcres: 2.8, status: 'Flagged', procurementLots: 1, lastUpdated: '2026-12-11T13:25:00Z' },
  { id: 'FPO-1014', name: 'Nitinbhai Desai', village: 'Navsari', district: 'Navsari, GJ', phone: '+91 98255 11223', crop: 'Cotton', landAcres: 10.2, status: 'Verified', procurementLots: 6, lastUpdated: '2026-12-16T10:50:00Z' },
  { id: 'FPO-1015', name: 'Rekhaben Makwana', village: 'Junagadh', district: 'Junagadh, GJ', phone: '+91 99099 44332', crop: 'Groundnut', landAcres: 5.5, status: 'Pending KYC', procurementLots: 2, lastUpdated: '2026-12-15T09:15:00Z' },
  { id: 'FPO-1016', name: 'Vijaybhai Bharwad', village: 'Savli', district: 'Vadodara, GJ', phone: '+91 98982 77665', crop: 'Cotton', landAcres: 7.8, status: 'Verified', procurementLots: 4, lastUpdated: '2026-12-13T16:00:00Z' },
  { id: 'FPO-1017', name: 'Vandana Patil', village: 'Dhule', district: 'Dhule, MH', phone: '+91 94230 22110', crop: 'Onion', landAcres: 6.2, status: 'Verified', procurementLots: 3, lastUpdated: '2026-12-12T10:30:00Z' },
  { id: 'FPO-1018', name: 'Jigneshbhai Panchal', village: 'Mehsana', district: 'Mehsana, GJ', phone: '+91 98250 88776', crop: 'Wheat', landAcres: 4.0, status: 'Inactive', procurementLots: 0, lastUpdated: '2026-11-19T14:20:00Z' },
  { id: 'FPO-1019', name: 'Ashokbhai Jadeja', village: 'Gondal', district: 'Rajkot, GJ', phone: '+91 99790 55443', crop: 'Groundnut', landAcres: 18.0, status: 'Verified', procurementLots: 11, lastUpdated: '2026-12-17T07:00:00Z' },
  { id: 'FPO-1020', name: 'Sneha Joshi', village: 'Kolhapur', district: 'Kolhapur, MH', phone: '+91 98224 33221', crop: 'Turmeric', landAcres: 3.5, status: 'Pending KYC', procurementLots: 0, lastUpdated: '2026-12-14T15:45:00Z' },
  { id: 'FPO-1021', name: 'Rameshbhai Prajapati', village: 'Patan', district: 'Patan, GJ', phone: '+91 98795 66112', crop: 'Wheat', landAcres: 8.0, status: 'Verified', procurementLots: 5, lastUpdated: '2026-12-15T12:10:00Z' },
  { id: 'FPO-1022', name: 'Deepak Chavan', village: 'Solapur', district: 'Solapur, MH', phone: '+91 97640 99887', crop: 'Onion', landAcres: 5.2, status: 'Flagged', procurementLots: 1, lastUpdated: '2026-12-10T11:15:00Z' },
  { id: 'FPO-1023', name: 'Gita Parmar', village: 'Ankleshwar', district: 'Bharuch, GJ', phone: '+91 98258 44990', crop: 'Cotton', landAcres: 4.8, status: 'Verified', procurementLots: 2, lastUpdated: '2026-12-16T08:40:00Z' },
  { id: 'FPO-1024', name: 'Sureshbhai Ahir', village: 'Amreli', district: 'Amreli, GJ', phone: '+91 99241 77223', crop: 'Groundnut', landAcres: 11.4, status: 'Verified', procurementLots: 6, lastUpdated: '2026-12-15T16:30:00Z' },
  { id: 'FPO-1025', name: 'Manishbhai Trivedi', village: 'Halol', district: 'Panchmahal, GJ', phone: '+91 98984 11556', crop: 'Wheat', landAcres: 5.6, status: 'Pending KYC', procurementLots: 1, lastUpdated: '2026-12-16T07:50:00Z' },
  { id: 'FPO-1026', name: 'Pooja Gaikwad', village: 'Pune Rural', district: 'Pune, MH', phone: '+91 98505 88224', crop: 'Onion', landAcres: 3.2, status: 'Verified', procurementLots: 2, lastUpdated: '2026-12-13T09:20:00Z' },
  { id: 'FPO-1027', name: 'Harshadbhai Nayak', village: 'Surat', district: 'Surat, GJ', phone: '+91 98251 99004', crop: 'Cotton', landAcres: 7.0, status: 'Inactive', procurementLots: 0, lastUpdated: '2026-11-05T10:00:00Z' },
  { id: 'FPO-1028', name: 'Lata Bhosale', village: 'Sangli', district: 'Sangli, MH', phone: '+91 94220 33778', crop: 'Turmeric', landAcres: 4.4, status: 'Verified', procurementLots: 4, lastUpdated: '2026-12-14T14:00:00Z' },
  { id: 'FPO-1029', name: 'Vinodbhai Thakor', village: 'Kadi', district: 'Mehsana, GJ', phone: '+91 97250 55889', crop: 'Cotton', landAcres: 6.8, status: 'Pending KYC', procurementLots: 0, lastUpdated: '2026-12-16T12:15:00Z' },
  { id: 'FPO-1030', name: 'Nirmalaben Pandya', village: 'Bhavnagar', district: 'Bhavnagar, GJ', phone: '+91 98245 22991', crop: 'Groundnut', landAcres: 9.0, status: 'Verified', procurementLots: 5, lastUpdated: '2026-12-17T05:45:00Z' }
];

const INITIAL_AUDITS = [
  {
    id: 'AUD-9004',
    timestamp: '2026-12-16T11:22:00Z',
    actor: 'Priya Sharma (Field Officer)',
    actionType: 'Bulk Update',
    affectedCount: 3,
    affectedIds: ['FPO-1001', 'FPO-1003', 'FPO-1005'],
    reason: 'Verified Aadhaar and 7/12 land extract documents from Anand/Vadodara camp.',
    summary: 'Status: Pending KYC → Verified'
  },
  {
    id: 'AUD-9003',
    timestamp: '2026-12-14T16:46:00Z',
    actor: 'Arjun Mehta (Compliance)',
    actionType: 'Single Edit',
    affectedCount: 1,
    affectedIds: ['FPO-1004'],
    reason: 'Bank account IFSC mismatch during onion procurement settlement.',
    summary: 'Status: Verified → Flagged'
  },
  {
    id: 'AUD-9002',
    timestamp: '2026-12-12T09:15:00Z',
    actor: 'Kavita Desai (Admin)',
    actionType: 'Export',
    affectedCount: 18,
    affectedIds: ['All Verified Gujarat Members'],
    reason: 'Quarterly NABARD compliance submission.',
    summary: 'Exported CSV (18 records)'
  },
  {
    id: 'AUD-9001',
    timestamp: '2026-12-10T10:00:00Z',
    actor: 'Priya Sharma (Field Officer)',
    actionType: 'Create',
    affectedCount: 1,
    affectedIds: ['FPO-1030'],
    reason: 'New onboarding from Bhavnagar Groundnut Collective.',
    summary: 'Created farmer record Nirmalaben Pandya'
  }
];

const CROPS = ['Cotton', 'Wheat', 'Groundnut', 'Onion', 'Turmeric'];
const STATUSES = ['Verified', 'Pending KYC', 'Flagged', 'Inactive'];
const ACTION_TYPES = ['All', 'Bulk Update', 'Single Edit', 'Create', 'Delete', 'Export'];

// ============================================================================
// UTILITY COMPONENTS & BADGES
// ============================================================================
function StatusBadge({ status }) {
  const styles = {
    'Verified': 'bg-emerald-50 text-emerald-800 border-emerald-200 ring-emerald-600/20',
    'Pending KYC': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
    'Flagged': 'bg-rose-50 text-rose-800 border-rose-200 ring-rose-600/20',
    'Inactive': 'bg-slate-100 text-slate-600 border-slate-200 ring-slate-500/20',
  };
  const icons = {
    'Verified': <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" aria-hidden="true" />,
    'Pending KYC': <Clock className="w-3.5 h-3.5 mr-1 text-amber-600" aria-hidden="true" />,
    'Flagged': <AlertTriangle className="w-3.5 h-3.5 mr-1 text-rose-600" aria-hidden="true" />,
    'Inactive': <UserX className="w-3.5 h-3.5 mr-1 text-slate-500" aria-hidden="true" />,
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || styles['Inactive']}`}>
      {icons[status]}
      {status}
    </span>
  );
}

function ActionBadge({ type }) {
  const styles = {
    'Bulk Update': 'bg-indigo-50 text-indigo-800 border-indigo-200',
    'Single Edit': 'bg-sky-50 text-sky-800 border-sky-200',
    'Create': 'bg-emerald-50 text-emerald-800 border-emerald-200',
    'Delete': 'bg-rose-50 text-rose-800 border-rose-200',
    'Export': 'bg-amber-50 text-amber-800 border-amber-200',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${styles[type] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
      {type}
    </span>
  );
}

function formatDate(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  // Primary in-memory "database"
  const [farmersDB, setFarmersDB] = useState(INITIAL_FARMERS);
  const [auditsDB, setAuditsDB] = useState(INITIAL_AUDITS);

  // Navigation state
  const [activeTab, setActiveTab] = useState('farmers'); // 'farmers' | 'audits'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Error simulation toggle
  const [simulateApiError, setSimulateApiError] = useState(false);

  // Table query parameters (Server-side simulation)
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [cropFilter, setCropFilter] = useState('All');
  const [sortField, setSortField] = useState('lastUpdated');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Simulated API Response state
  const [tableData, setTableData] = useState([]);
  const [totalFiltered, setTotalFiltered] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  // Selection state
  const [selectedIds, setSelectedIds] = useState(new Set());

  // Modals & Drawers state
  const [bulkModal, setBulkModal] = useState({ open: false, action: null, label: '', newStatus: null, isDestructive: false });
  const [bulkReason, setBulkReason] = useState('');
  const [isProcessingBulk, setIsProcessingBulk] = useState(false);

  const [selectedFarmer, setSelectedFarmer] = useState(null); // For slide-over drawer
  const [drawerNote, setDrawerNote] = useState('');

  const [newFarmerModalOpen, setNewFarmerModalOpen] = useState(false);
  const [newFarmerForm, setNewFarmerForm] = useState({
    name: '',
    village: '',
    district: 'Vadodara, GJ',
    phone: '+91 ',
    crop: 'Cotton',
    landAcres: '4.0',
    status: 'Pending KYC'
  });

  // Audit History filters
  const [auditSearch, setAuditSearch] = useState('');
  const [auditTypeFilter, setAuditTypeFilter] = useState('All');

  // Toast notifications
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  // Debounce search input (350ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim().toLowerCase());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Simulated Server-Side API Fetch for Farmers
  const fetchFarmers = useCallback(() => {
    setIsLoading(true);
    setApiError(null);

    const timer = setTimeout(() => {
      if (simulateApiError) {
        setApiError('Failed to connect to KrishiSahyog API (HTTP 503 Service Unavailable). Please retry.');
        setIsLoading(false);
        return;
      }

      // 1. Filter
      let filtered = farmersDB.filter((f) => {
        const matchesSearch =
          !debouncedSearch ||
          f.name.toLowerCase().includes(debouncedSearch) ||
          f.id.toLowerCase().includes(debouncedSearch) ||
          f.village.toLowerCase().includes(debouncedSearch) ||
          f.district.toLowerCase().includes(debouncedSearch);
        const matchesStatus = statusFilter === 'All' || f.status === statusFilter;
        const matchesCrop = cropFilter === 'All' || f.crop === cropFilter;
        return matchesSearch && matchesStatus && matchesCrop;
      });

      // 2. Sort
      filtered.sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];
        if (sortField === 'landAcres') {
          valA = Number(valA);
          valB = Number(valB);
        } else if (typeof valA === 'string') {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }
        if (valA < valB) return sortDir === 'asc' ? -1 : 1;
        if (valA > valB) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });

      // 3. Paginate
      const total = filtered.length;
      const start = (page - 1) * pageSize;
      const paginated = filtered.slice(start, start + pageSize);

      setTotalFiltered(total);
      setTableData(paginated);
      setIsLoading(false);
    }, 420);

    return () => clearTimeout(timer);
  }, [farmersDB, debouncedSearch, statusFilter, cropFilter, sortField, sortDir, page, pageSize, simulateApiError]);

  useEffect(() => {
    const cleanup = fetchFarmers();
    return cleanup;
  }, [fetchFarmers]);

  // Helper to prepend an audit entry
  const logAudit = useCallback(({ actionType, affectedIds, reason, summary }) => {
    const nextNum = 9000 + auditsDB.length + 1;
    const entry = {
      id: `AUD-${nextNum}`,
      timestamp: new Date().toISOString(),
      actor: 'Kavita Desai (Operations)',
      actionType,
      affectedCount: affectedIds.length,
      affectedIds,
      reason: reason?.trim() || 'No additional remarks provided.',
      summary
    };
    setAuditsDB((prev) => [entry, ...prev]);
  }, [auditsDB.length]);

  // Global Quick Stats
  const stats = useMemo(() => {
    const total = farmersDB.length;
    const pendingKyc = farmersDB.filter((f) => f.status === 'Pending KYC').length;
    const activeLots = farmersDB.reduce((sum, f) => sum + (f.procurementLots || 0), 0);
    const recentAudits = auditsDB.length;
    return { total, pendingKyc, activeLots, recentAudits };
  }, [farmersDB, auditsDB]);

  // Selection Handlers
  const pageIds = tableData.map((r) => r.id);
  const allOnPageSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.has(id));
  const someOnPageSelected = pageIds.some((id) => selectedIds.has(id));

  const toggleSelectAllOnPage = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) {
        pageIds.forEach((id) => next.delete(id));
      } else {
        pageIds.forEach((id) => next.add(id));
      }
      return next;
    });
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Sorting handler
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setPage(1);
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <ArrowUpDown className="w-3.5 h-3.5 ml-1 text-slate-400" />;
    return sortDir === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 ml-1 text-emerald-700" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 ml-1 text-emerald-700" />
    );
  };

  // Clear filters
  const clearFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setStatusFilter('All');
    setCropFilter('All');
    setPage(1);
  };

  // Export CSV helper
  const exportSelectedCSV = () => {
    const selectedRecords = farmersDB.filter((f) => selectedIds.has(f.id));
    if (selectedRecords.length === 0) return;

    const headers = ['FPO ID', 'Name', 'Village', 'District', 'Phone', 'Primary Crop', 'Land (Acres)', 'Status', 'Procurement Lots', 'Last Updated'];
    const rows = selectedRecords.map((f) => [
      f.id,
      `"${f.name}"`,
      `"${f.village}"`,
      `"${f.district}"`,
      `"${f.phone}"`,
      f.crop,
      f.landAcres,
      f.status,
      f.procurementLots,
      f.lastUpdated
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [
      headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Darshansahyog_farmers_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    logAudit({
      actionType: 'Export',
      affectedIds: selectedRecords.map((r) => r.id),
      reason: 'Staff exported selected member records to CSV.',
      summary: `Exported CSV (${selectedRecords.length} record${selectedRecords.length > 1 ? 's' : ''})`
    });
    addToast(`Exported ${selectedRecords.length} record(s) to CSV.`, 'success');
    setSelectedIds(new Set());
  };

  // Open Bulk Confirmation Modal
  const openBulkModal = (action, label, newStatus = null, isDestructive = false) => {
    setBulkReason('');
    setBulkModal({ open: true, action, label, newStatus, isDestructive });
  };

  // Execute Confirmed Bulk Action
  const confirmBulkAction = () => {
    setIsProcessingBulk(true);
    const idsArray = Array.from(selectedIds);

    setTimeout(() => {
      if (bulkModal.action === 'delete') {
        setFarmersDB((prev) => prev.filter((f) => !selectedIds.has(f.id)));
        logAudit({
          actionType: 'Delete',
          affectedIds: idsArray,
          reason: bulkReason,
          summary: `Permanently removed ${idsArray.length} farmer record(s)`
        });
        addToast(`Deleted ${idsArray.length} farmer record(s).`, 'info');
      } else if (bulkModal.newStatus) {
        const now = new Date().toISOString();
        setFarmersDB((prev) =>
          prev.map((f) =>
            selectedIds.has(f.id) ? { ...f, status: bulkModal.newStatus, lastUpdated: now } : f
          )
        );
        logAudit({
          actionType: 'Bulk Update',
          affectedIds: idsArray,
          reason: bulkReason,
          summary: `Bulk Status → ${bulkModal.newStatus} (${idsArray.length} records)`
        });
        addToast(`Updated ${idsArray.length} farmer(s) to "${bulkModal.newStatus}".`, 'success');
      }

      setIsProcessingBulk(false);
      setBulkModal({ open: false, action: null, label: '', newStatus: null, isDestructive: false });
      setSelectedIds(new Set());
    }, 350);
  };

  // Single Farmer Status Update from Detail Drawer
  const updateSingleFarmerStatus = (farmer, newStatus) => {
    if (farmer.status === newStatus) return;
    const oldStatus = farmer.status;
    const now = new Date().toISOString();

    setFarmersDB((prev) =>
      prev.map((f) => (f.id === farmer.id ? { ...f, status: newStatus, lastUpdated: now } : f))
    );
    setSelectedFarmer((prev) => (prev && prev.id === farmer.id ? { ...prev, status: newStatus, lastUpdated: now } : prev));

    logAudit({
      actionType: 'Single Edit',
      affectedIds: [farmer.id],
      reason: drawerNote || `Updated KYC status from detail drawer.`,
      summary: `Status: ${oldStatus} → ${newStatus}`
    });
    setDrawerNote('');
    addToast(`${farmer.name} marked as ${newStatus}.`, 'success');
  };

  // Create New Farmer
  const handleCreateFarmer = (e) => {
    e.preventDefault();
    if (!newFarmerForm.name.trim() || !newFarmerForm.village.trim()) {
      addToast('Name and Village are required.', 'error');
      return;
    }
    const maxNum = farmersDB.reduce((max, f) => {
      const n = parseInt(f.id.replace('FPO-', ''), 10);
      return isNaN(n) ? max : Math.max(max, n);
    }, 1030);
    const newId = `FPO-${maxNum + 1}`;
    const newRecord = {
      id: newId,
      name: newFarmerForm.name.trim(),
      village: newFarmerForm.village.trim(),
      district: newFarmerForm.district.trim() || 'Vadodara, GJ',
      phone: newFarmerForm.phone.trim() || '+91 98000 00000',
      crop: newFarmerForm.crop,
      landAcres: parseFloat(newFarmerForm.landAcres) || 1.0,
      status: newFarmerForm.status,
      procurementLots: 0,
      lastUpdated: new Date().toISOString()
    };

    setFarmersDB((prev) => [newRecord, ...prev]);
    logAudit({
      actionType: 'Create',
      affectedIds: [newId],
      reason: 'Onboarded via back-office Quick Add.',
      summary: `Created farmer record ${newRecord.name}`
    });

    setNewFarmerModalOpen(false);
    setNewFarmerForm({
      name: '',
      village: '',
      district: 'Vadodara, GJ',
      phone: '+91 ',
      crop: 'Cotton',
      landAcres: '4.0',
      status: 'Pending KYC'
    });
    addToast(`Added ${newRecord.name} (${newId}).`, 'success');
    setPage(1);
  };

  // Filtered audits
  const filteredAudits = useMemo(() => {
    const q = auditSearch.trim().toLowerCase();
    return auditsDB.filter((a) => {
      const matchesType = auditTypeFilter === 'All' || a.actionType === auditTypeFilter;
      const matchesQ =
        !q ||
        a.actor.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.reason.toLowerCase().includes(q) ||
        a.affectedIds.some((id) => id.toLowerCase().includes(q));
      return matchesType && matchesQ;
    });
  }, [auditsDB, auditSearch, auditTypeFilter]);

  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const selectedFarmersPreview = farmersDB.filter((f) => selectedIds.has(f.id));

  // Keyboard Escape handler for modals & drawer
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (bulkModal.open) setBulkModal({ open: false, action: null, label: '', newStatus: null, isDestructive: false });
        else if (newFarmerModalOpen) setNewFarmerModalOpen(false);
        else if (selectedFarmer) setSelectedFarmer(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bulkModal.open, newFarmerModalOpen, selectedFarmer]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row font-sans">
      {/* ================================================================= */}
      {/* SIDEBAR NAVIGATION (Desktop fixed + Mobile Drawer)                */}
      {/* ================================================================= */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-emerald-950 text-emerald-50 flex flex-col transition-transform duration-200 ease-in-out shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        aria-label="Sidebar Navigation"
      >
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-emerald-900/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center shadow-inner">
              <Sprout className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <span className="font-bold text-base tracking-tight text-white block leading-none">
                KrishiSahyog
              </span>
              <span className="text-[11px] font-medium text-emerald-300 tracking-wider uppercase">
                FPO Back-Office
              </span>
            </div>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-emerald-200 hover:bg-emerald-900"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-5 space-y-1.5">
          <button
            onClick={() => {
              setActiveTab('farmers');
              setMobileMenuOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'farmers'
                ? 'bg-emerald-800/90 text-white shadow-sm ring-1 ring-emerald-600/50'
                : 'text-emerald-200 hover:bg-emerald-900/70 hover:text-white'
            }`}
            aria-current={activeTab === 'farmers' ? 'page' : undefined}
          >
            <span className="flex items-center gap-3">
              <Users className="w-4 h-4" aria-hidden="true" />
              Farmer Records
            </span>
            <span className="px-2 py-0.5 text-xs rounded-full bg-emerald-900 text-emerald-200 font-semibold">
              {stats.total}
            </span>
          </button>

          <button
            onClick={() => {
              setActiveTab('audits');
              setMobileMenuOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'audits'
                ? 'bg-emerald-800/90 text-white shadow-sm ring-1 ring-emerald-600/50'
                : 'text-emerald-200 hover:bg-emerald-900/70 hover:text-white'
            }`}
            aria-current={activeTab === 'audits' ? 'page' : undefined}
          >
            <span className="flex items-center gap-3">
              <History className="w-4 h-4" aria-hidden="true" />
              Audit History
            </span>
            <span className="px-2 py-0.5 text-xs rounded-full bg-emerald-900 text-emerald-200 font-semibold">
              {stats.recentAudits}
            </span>
          </button>
        </nav>

        {/* Staff Profile Footer */}
        <div className="p-4 border-t border-emerald-900/80 bg-emerald-950/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-700 text-white font-semibold flex items-center justify-center text-sm">
              DRS
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">Kavita Desai</p>
              <p className="text-xs text-emerald-300 truncate">Operations Lead • GJ/MH</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ================================================================= */}
      {/* MAIN CONTENT AREA                                                 */}
      {/* ================================================================= */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight truncate">
              {activeTab === 'farmers' ? 'Farmer Member Records' : 'Audit History & Compliance Log'}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Simulate API Error Button (for testing error states) */}
            <button
              onClick={() => {
                setSimulateApiError((prev) => !prev);
                setApiError(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                simulateApiError
                  ? 'bg-rose-50 text-rose-700 border-rose-300 hover:bg-rose-100'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
              title="Toggle simulated HTTP 503 error state"
            >
              <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {simulateApiError ? 'Error Mode: ON' : 'Simulate API Error'}
              </span>
            </button>

            <button
              onClick={() => setNewFarmerModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-1"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">New Farmer</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Global Quick Stats */}
          <section aria-label="Key Organization Metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Farmers</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Pending KYC</p>
                <p className="text-2xl font-bold text-amber-700 mt-1">{stats.pendingKyc}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Procurement Lots</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stats.activeLots}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-sky-50 flex items-center justify-center text-sky-700">
                <Package className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Audit Events</p>
                <p className="text-2xl font-bold text-emerald-800 mt-1">{stats.recentAudits}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-700">
                <Activity className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>
          </section>

          {/* =============================================================== */}
          {/* VIEW 1: FARMER RECORDS TABLE                                    */}
          {/* =============================================================== */}
          {activeTab === 'farmers' && (
            <section className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
              {/* Toolbar: Search & Filters */}
              <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row gap-3 md:items-center justify-between bg-slate-50/50">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search by name, FPO ID, or village..."
                    aria-label="Search farmers by name, FPO ID, or village"
                    className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mr-1">
                    <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Filter:</span>
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value);
                      setPage(1);
                    }}
                    aria-label="Filter by KYC Status"
                    className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="All">All Statuses</option>
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>

                  <select
                    value={cropFilter}
                    onChange={(e) => {
                      setCropFilter(e.target.value);
                      setPage(1);
                    }}
                    aria-label="Filter by Primary Crop"
                    className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="All">All Crops</option>
                    {CROPS.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>

                  {(searchInput || statusFilter !== 'All' || cropFilter !== 'All') && (
                    <button
                      onClick={clearFilters}
                      className="px-2.5 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Bulk Actions Toolbar (Visible when 1+ rows selected) */}
              {selectedIds.size > 0 && (
                <div
                  role="region"
                  aria-label="Bulk actions"
                  className="px-4 py-3 bg-emerald-900 text-white flex flex-wrap items-center justify-between gap-3 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-600 text-white">
                      {selectedIds.size} selected
                    </span>
                    <button
                      onClick={() => setSelectedIds(new Set())}
                      className="text-xs text-emerald-200 hover:text-white underline"
                    >
                      Clear selection
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => openBulkModal('verify', 'Verify KYC', 'Verified', false)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Verify KYC
                    </button>
                    <button
                      onClick={() => openBulkModal('flag', 'Flag for Review', 'Flagged', false)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-600 hover:bg-amber-500 text-white transition-colors"
                    >
                      <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                      Flag for Review
                    </button>
                    <button
                      onClick={() => openBulkModal('inactive', 'Mark Inactive', 'Inactive', false)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-white transition-colors"
                    >
                      <UserX className="w-3.5 h-3.5" aria-hidden="true" />
                      Mark Inactive
                    </button>
                    <button
                      onClick={exportSelectedCSV}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Export CSV
                    </button>
                    <button
                      onClick={() => openBulkModal('delete', 'Delete Selected', null, true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Delete
                    </button>
                  </div>
                </div>
              )}

              {/* API ERROR STATE */}
              {apiError && !isLoading && (
                <div role="alert" className="p-8 text-center flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mb-3">
                    <AlertTriangle className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Unable to load farmer records</h3>
                  <p className="text-sm text-slate-600 mt-1 max-w-md">{apiError}</p>
                  <button
                    onClick={() => {
                      setSimulateApiError(false);
                      fetchFarmers();
                    }}
                    className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                    Retry Request
                  </button>
                </div>
              )}

              {/* DATA TABLE */}
              {!apiError && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        <th className="py-3.5 pl-4 pr-2 w-10">
                          <input
                            type="checkbox"
                            checked={allOnPageSelected}
                            ref={(el) => {
                              if (el) el.indeterminate = someOnPageSelected && !allOnPageSelected;
                            }}
                            onChange={toggleSelectAllOnPage}
                            aria-label="Select all farmers on this page"
                            className="w-4 h-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600 cursor-pointer"
                          />
                        </th>
                        <th className="py-3.5 px-3">FPO ID</th>
                        <th className="py-3.5 px-3">
                          <button
                            onClick={() => handleSort('name')}
                            className="inline-flex items-center hover:text-slate-900 font-semibold uppercase"
                          >
                            Farmer Name <SortIcon field="name" />
                          </button>
                        </th>
                        <th className="py-3.5 px-3">
                          <button
                            onClick={() => handleSort('village')}
                            className="inline-flex items-center hover:text-slate-900 font-semibold uppercase"
                          >
                            Village <SortIcon field="village" />
                          </button>
                        </th>
                        <th className="py-3.5 px-3">Primary Crop</th>
                        <th className="py-3.5 px-3">
                          <button
                            onClick={() => handleSort('landAcres')}
                            className="inline-flex items-center hover:text-slate-900 font-semibold uppercase"
                          >
                            Land (ac) <SortIcon field="landAcres" />
                          </button>
                        </th>
                        <th className="py-3.5 px-3">
                          <button
                            onClick={() => handleSort('status')}
                            className="inline-flex items-center hover:text-slate-900 font-semibold uppercase"
                          >
                            Status <SortIcon field="status" />
                          </button>
                        </th>
                        <th className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => handleSort('lastUpdated')}
                            className="inline-flex items-center hover:text-slate-900 font-semibold uppercase"
                          >
                            Last Updated <SortIcon field="lastUpdated" />
                          </button>
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-200 text-sm">
                      {/* LOADING SKELETON */}
                      {isLoading &&
                        Array.from({ length: Math.min(pageSize, 6) }).map((_, idx) => (
                          <tr key={idx} className="animate-pulse">
                            <td className="py-4 pl-4 pr-2"><div className="w-4 h-4 bg-slate-200 rounded" /></td>
                            <td className="py-4 px-3"><div className="h-4 w-16 bg-slate-200 rounded" /></td>
                            <td className="py-4 px-3"><div className="h-4 w-36 bg-slate-200 rounded" /></td>
                            <td className="py-4 px-3"><div className="h-4 w-24 bg-slate-200 rounded" /></td>
                            <td className="py-4 px-3"><div className="h-4 w-20 bg-slate-200 rounded" /></td>
                            <td className="py-4 px-3"><div className="h-4 w-12 bg-slate-200 rounded" /></td>
                            <td className="py-4 px-3"><div className="h-5 w-24 bg-slate-200 rounded-full" /></td>
                            <td className="py-4 px-4"><div className="h-4 w-28 bg-slate-200 rounded ml-auto" /></td>
                          </tr>
                        ))}

                      {/* EMPTY STATE */}
                      {!isLoading && tableData.length === 0 && (
                        <tr>
                          <td colSpan={8} className="py-12 px-4 text-center">
                            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                              <Search className="w-6 h-6" aria-hidden="true" />
                            </div>
                            <h3 className="text-base font-bold text-slate-900">No farmer records found</h3>
                            <p className="text-sm text-slate-500 mt-1">
                              Try adjusting your search query or clearing the active filters.
                            </p>
                            <button
                              onClick={clearFilters}
                              className="mt-4 inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                            >
                              Clear Filters
                            </button>
                          </td>
                        </tr>
                      )}

                      {/* ROWS */}
                      {!isLoading &&
                        tableData.map((farmer) => {
                          const isSelected = selectedIds.has(farmer.id);
                          return (
                            <tr
                              key={farmer.id}
                              onClick={() => setSelectedFarmer(farmer)}
                              className={`cursor-pointer transition-colors ${
                                isSelected ? 'bg-emerald-50/70 hover:bg-emerald-50' : 'hover:bg-slate-50'
                              }`}
                            >
                              <td
                                className="py-3.5 pl-4 pr-2"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => toggleSelectRow(farmer.id)}
                                  aria-label={`Select ${farmer.name}`}
                                  className="w-4 h-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600 cursor-pointer"
                                />
                              </td>
                              <td className="py-3.5 px-3 font-mono text-xs font-semibold text-emerald-800">
                                {farmer.id}
                              </td>
                              <td className="py-3.5 px-3">
                                <div className="font-semibold text-slate-900">{farmer.name}</div>
                                <div className="text-xs text-slate-500">{farmer.phone}</div>
                              </td>
                              <td className="py-3.5 px-3">
                                <div className="text-slate-800">{farmer.village}</div>
                                <div className="text-xs text-slate-500">{farmer.district}</div>
                              </td>
                              <td className="py-3.5 px-3">
                                <span className="inline-flex items-center gap-1 text-slate-700 font-medium">
                                  <Wheat className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                                  {farmer.crop}
                                </span>
                              </td>
                              <td className="py-3.5 px-3 font-medium text-slate-800">
                                {farmer.landAcres.toFixed(1)} ac
                              </td>
                              <td className="py-3.5 px-3">
                                <StatusBadge status={farmer.status} />
                              </td>
                              <td className="py-3.5 px-4 text-right text-xs text-slate-500 whitespace-nowrap">
                                {formatDate(farmer.lastUpdated)}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* PAGINATION FOOTER */}
              {!apiError && (
                <div className="px-4 py-3 border-t border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-3 text-slate-600">
                    <span>
                      Showing{' '}
                      <strong className="font-semibold text-slate-900">
                        {totalFiltered === 0 ? 0 : (page - 1) * pageSize + 1}
                      </strong>{' '}
                      to{' '}
                      <strong className="font-semibold text-slate-900">
                        {Math.min(page * pageSize, totalFiltered)}
                      </strong>{' '}
                      of <strong className="font-semibold text-slate-900">{totalFiltered}</strong> records
                    </span>
                    <select
                      value={pageSize}
                      onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setPage(1);
                      }}
                      aria-label="Rows per page"
                      className="px-2 py-1 text-xs bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    >
                      <option value={5}>5 / page</option>
                      <option value={10}>10 / page</option>
                      <option value={20}>20 / page</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page <= 1 || isLoading}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      Prev
                    </button>
                    <span className="px-2 text-xs font-medium text-slate-600">
                      Page {page} of {totalPages}
                    </span>
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page >= totalPages || isLoading}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* =============================================================== */}
          {/* VIEW 2: AUDIT HISTORY                                           */}
          {/* =============================================================== */}
          {activeTab === 'audits' && (
            <section className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-3 sm:items-center justify-between bg-slate-50/50">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                  <input
                    type="search"
                    value={auditSearch}
                    onChange={(e) => setAuditSearch(e.target.value)}
                    placeholder="Search actor, FPO ID, summary, or note..."
                    aria-label="Search audit history"
                    className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <select
                  value={auditTypeFilter}
                  onChange={(e) => setAuditTypeFilter(e.target.value)}
                  aria-label="Filter by audit action type"
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  {ACTION_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      <th className="py-3.5 px-4">Timestamp</th>
                      <th className="py-3.5 px-3">Staff Actor</th>
                      <th className="py-3.5 px-3">Action</th>
                      <th className="py-3.5 px-3">Affected Records</th>
                      <th className="py-3.5 px-3">Change Summary</th>
                      <th className="py-3.5 px-4">Reason / Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {filteredAudits.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-slate-500">
                          No audit entries match your current filter.
                        </td>
                      </tr>
                    ) : (
                      filteredAudits.map((log) => (
                        <tr key={log.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-500 font-mono">
                            {formatDate(log.timestamp)}
                          </td>
                          <td className="py-3.5 px-3 font-medium text-slate-900 whitespace-nowrap">
                            {log.actor}
                          </td>
                          <td className="py-3.5 px-3 whitespace-nowrap">
                            <ActionBadge type={log.actionType} />
                          </td>
                          <td className="py-3.5 px-3">
                            <div className="text-xs font-semibold text-slate-700">
                              {log.affectedCount} record{log.affectedCount > 1 ? 's' : ''}
                            </div>
                            <div className="text-[11px] font-mono text-slate-500 max-w-xs truncate" title={log.affectedIds.join(', ')}>
                              {log.affectedIds.join(', ')}
                            </div>
                          </td>
                          <td className="py-3.5 px-3 font-medium text-emerald-900">
                            {log.summary}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-slate-600 max-w-sm">
                            {log.reason}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* ================================================================= */}
      {/* BULK ACTION CONFIRMATION MODAL                                    */}
      {/* ================================================================= */}
      {bulkModal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bulk-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  bulkModal.isDestructive ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {bulkModal.isDestructive ? <Trash2 className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                </div>
                <div>
                  <h2 id="bulk-modal-title" className="text-lg font-bold text-slate-900">
                    Confirm: {bulkModal.label}
                  </h2>
                  <p className="text-xs text-slate-500">
                    This action will affect <strong>{selectedIds.size}</strong> farmer record{selectedIds.size > 1 ? 's' : ''}.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setBulkModal({ open: false, action: null, label: '', newStatus: null, isDestructive: false })}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
                  Affected Records Preview
                </p>
                <div className="max-h-36 overflow-y-auto bg-slate-50 border border-slate-200 rounded-lg divide-y divide-slate-200">
                  {selectedFarmersPreview.map((f) => (
                    <div key={f.id} className="px-3 py-2 flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-900">{f.name}</span>
                      <span className="font-mono text-slate-500">{f.id} • {f.village}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="bulk-reason" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Reason / Audit Note (recorded in Audit History)
                </label>
                <textarea
                  id="bulk-reason"
                  rows={3}
                  value={bulkReason}
                  onChange={(e) => setBulkReason(e.target.value)}
                  placeholder="e.g., Verified physical 7/12 extracts during December village camp..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5">
              <button
                onClick={() => setBulkModal({ open: false, action: null, label: '', newStatus: null, isDestructive: false })}
                disabled={isProcessingBulk}
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={confirmBulkAction}
                disabled={isProcessingBulk}
                className={`px-4 py-2 rounded-lg text-sm font-semibold text-white shadow-sm flex items-center gap-2 ${
                  bulkModal.isDestructive
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-emerald-700 hover:bg-emerald-800'
                }`}
              >
                {isProcessingBulk && <RefreshCw className="w-4 h-4 animate-spin" />}
                Confirm {bulkModal.label}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* FARMER DETAIL SLIDE-OVER DRAWER                                   */}
      {/* ================================================================= */}
      {selectedFarmer && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setSelectedFarmer(null)}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={`Details for ${selectedFarmer.name}`}
            className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 overflow-hidden"
          >
            <div className="p-5 border-b border-slate-200 flex items-start justify-between bg-emerald-950 text-white">
              <div>
                <span className="font-mono text-xs text-emerald-300">{selectedFarmer.id}</span>
                <h2 className="text-xl font-bold mt-0.5">{selectedFarmer.name}</h2>
                <p className="text-xs text-emerald-200 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {selectedFarmer.village}, {selectedFarmer.district}
                </p>
              </div>
              <button
                onClick={() => setSelectedFarmer(null)}
                className="p-1.5 rounded-lg text-emerald-200 hover:bg-emerald-900 hover:text-white"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Current Status & Quick Toggle */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600 uppercase">Current KYC Status</span>
                  <StatusBadge status={selectedFarmer.status} />
                </div>

                <div>
                  <label htmlFor="drawer-note" className="block text-xs font-medium text-slate-600 mb-1">
                    Optional Audit Remark
                  </label>
                  <input
                    id="drawer-note"
                    type="text"
                    value={drawerNote}
                    onChange={(e) => setDrawerNote(e.target.value)}
                    placeholder="Reason for status change..."
                    className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {STATUSES.map((st) => (
                    <button
                      key={st}
                      disabled={selectedFarmer.status === st}
                      onClick={() => updateSingleFarmerStatus(selectedFarmer, st)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        selectedFarmer.status === st
                          ? 'bg-emerald-700 text-white border-emerald-700 cursor-default'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-emerald-50 hover:border-emerald-300'
                      }`}
                    >
                      Set {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Farm Profile Details */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Farm & Contact Profile</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-xs text-slate-500 block">Phone Number</span>
                    <span className="font-semibold text-slate-900 mt-0.5 block">{selectedFarmer.phone}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-xs text-slate-500 block">Primary Crop</span>
                    <span className="font-semibold text-slate-900 mt-0.5 block">{selectedFarmer.crop}</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-xs text-slate-500 block">Landholding</span>
                    <span className="font-semibold text-slate-900 mt-0.5 block">{selectedFarmer.landAcres.toFixed(1)} Acres</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-xs text-slate-500 block">Procurement Lots</span>
                    <span className="font-semibold text-slate-900 mt-0.5 block">{selectedFarmer.procurementLots} Lots</span>
                  </div>
                </div>
              </div>

              {/* Mini Audit Timeline for this Farmer */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Member Audit Timeline</h3>
                <div className="space-y-2.5">
                  {auditsDB.filter((a) => a.affectedIds.includes(selectedFarmer.id)).length === 0 ? (
                    <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-lg border border-slate-200">
                      No recent audit events recorded for this member.
                    </p>
                  ) : (
                    auditsDB
                      .filter((a) => a.affectedIds.includes(selectedFarmer.id))
                      .map((entry) => (
                        <div key={entry.id} className="p-3 rounded-lg border border-slate-200 bg-white space-y-1">
                          <div className="flex items-center justify-between">
                            <ActionBadge type={entry.actionType} />
                            <span className="text-[11px] text-slate-400 font-mono">
                              {formatDate(entry.timestamp)}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-900 pt-0.5">{entry.summary}</p>
                          <p className="text-xs text-slate-500">{entry.reason}</p>
                          <p className="text-[11px] text-slate-400">By {entry.actor}</p>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ================================================================= */}
      {/* NEW FARMER QUICK ADD MODAL                                        */}
      {/* ================================================================= */}
      {newFarmerModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-farmer-title"
        >
          <form
            onSubmit={handleCreateFarmer}
            className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <h2 id="new-farmer-title" className="text-lg font-bold text-slate-900">
                Onboard New Farmer
              </h2>
              <button
                type="button"
                onClick={() => setNewFarmerModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-3.5 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  required
                  type="text"
                  value={newFarmerForm.name}
                  onChange={(e) => setNewFarmerForm({ ...newFarmerForm, name: e.target.value })}
                  placeholder="e.g., Rameshbhai Patel"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Village *</label>
                  <input
                    required
                    type="text"
                    value={newFarmerForm.village}
                    onChange={(e) => setNewFarmerForm({ ...newFarmerForm, village: e.target.value })}
                    placeholder="e.g., Padra"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">District</label>
                  <input
                    type="text"
                    value={newFarmerForm.district}
                    onChange={(e) => setNewFarmerForm({ ...newFarmerForm, district: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={newFarmerForm.phone}
                    onChange={(e) => setNewFarmerForm({ ...newFarmerForm, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Land (Acres)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={newFarmerForm.landAcres}
                    onChange={(e) => setNewFarmerForm({ ...newFarmerForm, landAcres: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Crop</label>
                  <select
                    value={newFarmerForm.crop}
                    onChange={(e) => setNewFarmerForm({ ...newFarmerForm, crop: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {CROPS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Initial Status</label>
                  <select
                    value={newFarmerForm.status}
                    onChange={(e) => setNewFarmerForm({ ...newFarmerForm, status: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setNewFarmerModalOpen(false)}
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm"
              >
                Add Farmer
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================================================================= */}
      {/* TOAST NOTIFICATIONS                                               */}
      {/* ================================================================= */}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`pointer-events-auto px-4 py-3 rounded-xl shadow-lg border text-sm font-medium flex items-center gap-2.5 transition-all ${
              t.type === 'error'
                ? 'bg-rose-900 text-white border-rose-700'
                : t.type === 'info'
                ? 'bg-slate-900 text-white border-slate-700'
                : 'bg-emerald-900 text-white border-emerald-700'
            }`}
          >
            {t.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-300 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
            )}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
import { test, expect } from '@playwright/test';

test.describe('FPO Back-Office Main User Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('table')).toBeVisible();
  });

  test('1. Server-side pagination navigates between pages', async ({ page }) => {
    await expect(page.getByText(/Page 1/i)).toBeVisible();

    const nextButton = page.getByRole('button', { name: /^next$/i });
    await nextButton.click();

    await expect(page.getByText(/Page 2/i)).toBeVisible();
  });

  test('2. Search, filter, and empty state handling', async ({ page }) => {
    const searchInput = page.getByPlaceholder(/search/i);
    await searchInput.fill('Rajeshbhai');
    await expect(page.getByText('Rajeshbhai')).toBeVisible();

    await searchInput.fill('NonExistentFarmerXYZ999');
    await expect(page.getByText(/no .*found|no records|no farmers/i)).toBeVisible();
  });

  test('3. Bulk action with confirmation modal logs to Audit History', async ({ page }) => {
    const checkboxes = page.getByRole('checkbox');
    await checkboxes.nth(1).check();

    const bulkButton = page.getByRole('button', { name: /verify|approve|bulk/i }).first();
    await bulkButton.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const reasonInput = dialog.getByRole('textbox').first();
    if (await reasonInput.isVisible()) {
      await reasonInput.fill('Verified during Q4 audit');
    }

    await dialog.getByRole('button', { name: /confirm|submit|approve/i }).click();
    await expect(dialog).toBeHidden();

    await page.getByRole('button', { name: /audit history/i }).click();
    await expect(page.getByText('Verified during Q4 audit')).toBeVisible();
  });

  test('4. Accessibility & keyboard focus check on modal', async ({ page }) => {
    const checkboxes = page.getByRole('checkbox');
    await checkboxes.nth(1).check();

    const bulkButton = page.getByRole('button', { name: /verify|approve|bulk/i }).first();
    await bulkButton.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });
});