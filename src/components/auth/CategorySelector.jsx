import React from 'react';

const CategorySelector = ({ options = [], value, onChange }) => {
  return (
    <select className="category-selector" value={value} onChange={onChange}>
      <option value="">Select category</option>
      {options.map((opt) => (
        <option key={opt.value || opt} value={opt.value || opt}>
          {opt.label || opt}
        </option>
      ))}
    </select>
  );
};

export default CategorySelector;
