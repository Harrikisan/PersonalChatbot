import React from 'react';
import { Dropdown } from 'primereact/dropdown';

function RoleSelector({ role, setRole }) {
  const roles = [
    { label: 'HR', value: 'HR' },
    { label: 'Legal', value: 'Legal' },
    { label: 'L1', value: 'L1' },
    { label: 'L2', value: 'L2' },
  ];

  return (
    <div className="p-field">
      <Dropdown
        value={role}
        options={roles}
        onChange={(e) => setRole(e.value)}
        placeholder="Select Role"
        className="w-full"
      />
    </div>
  );
}

export default RoleSelector;
