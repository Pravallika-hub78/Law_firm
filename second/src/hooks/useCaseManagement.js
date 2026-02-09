import { useState } from 'react';

const useCaseManagement = () => {
  const [cases, setCases] = useState([
    {
      id: 1,
      caseNo: '1024',
      title: 'State vs Rakesh Kumar',
      client: 'Rakesh Kumar',
      court: 'High Court',
      type: 'Criminal',
      lawyer: 'Advocate A',
      status: 'Active'
    }
  ]);

  const [filters, setFilters] = useState({
    caseNumber: '',
    clientName: '',
    court: '',
    caseType: '',
    status: '',
    lawyer: '',
    practiceArea: ''
  });

  const [formData, setFormData] = useState({
    caseNo: '',
    title: '',
    client: '',
    court: '',
    type: '',
    lawyer: ''
  });

  const [editingIndex, setEditingIndex] = useState(null);

  const addCase = (newCase) => {
    setCases([...cases, { ...newCase, id: cases.length + 1, status: 'Active' }]);
  };

  const updateCase = (index, updatedCase) => {
    setCases(cases.map((c, i) => (i === index ? { ...c, ...updatedCase } : c)));
  };

  const deleteCase = (id) => {
    setCases(cases.filter((c) => c.id !== id));
  };

  const filterCases = () => {
    return cases.filter((c) => {
      return (
        (!filters.caseNumber || c.caseNo.includes(filters.caseNumber)) &&
        (!filters.clientName || c.client.toLowerCase().includes(filters.clientName.toLowerCase())) &&
        (!filters.court || c.court === filters.court) &&
        (!filters.caseType || c.type === filters.caseType) &&
        (!filters.status || c.status === filters.status) &&
        (!filters.lawyer || c.lawyer === filters.lawyer)
      );
    });
  };

  const resetFilters = () => {
    setFilters({
      caseNumber: '',
      clientName: '',
      court: '',
      caseType: '',
      status: '',
      lawyer: '',
      practiceArea: ''
    });
  };

  return {
    cases,
    filters,
    formData,
    editingIndex,
    setFilters,
    setFormData,
    setEditingIndex,
    addCase,
    updateCase,
    deleteCase,
    filterCases,
    resetFilters
  };
};

export default useCaseManagement;