import Select from "react-select";
import { SortField, SortDirection } from "./types/user";

type ControlsProps = {
  sortField: SortField;
  sortDirection: SortDirection;
  onSortFieldChange: (field: SortField) => void;
  onSortDirectionChange: (direction: SortDirection) => void;
};

const Controls = ({
  sortField,
  sortDirection,
  onSortFieldChange,
  onSortDirectionChange,
}: ControlsProps) => {
  const fieldOptions = [
    { label: "Name", value: "name" },
    { label: "Company", value: "company" },
    { label: "Email", value: "email" },
  ];
  const directionOptions = [
    { label: "Ascending", value: "ascending" },
    { label: "Descending", value: "descending" },
  ];

  return (
    <div className="gallery-controls controls">
      <div className="form-group group">
        <label htmlFor="sort-field" className="label">
          Sort Field
        </label>
        <Select
          options={fieldOptions}
          inputId="sort-field"
          className="input"
          value={fieldOptions.find((option) => option.value === sortField)}
          onChange={(option) => option && onSortFieldChange(option.value as SortField)}
        />
      </div>
      <div className="form-group group">
        <label htmlFor="sort-direction" className="label">
          Sort Direction
        </label>
        <Select
          options={directionOptions}
          inputId="sort-direction"
          className="input"
          value={directionOptions.find((option) => option.value === sortDirection)}
          onChange={(option) => option && onSortDirectionChange(option.value as SortDirection)}
        />
      </div>
    </div>
  );
};

export default Controls;
