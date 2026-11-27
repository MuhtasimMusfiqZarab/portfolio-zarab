import React from 'react';
import { ButtonDropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap';

interface DropdownEntry {
  key: string;
  text: string;
  handlers: React.ComponentProps<typeof DropdownItem>;
}

interface PortButtonDropdownProps {
  items: DropdownEntry[];
}

const PortButtonDropdown = ({items}: PortButtonDropdownProps) => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  return (
    <ButtonDropdown
      className="port-dropdown"
      isOpen={dropdownOpen}
      toggle={() => setDropdownOpen(open => !open)}>
      <DropdownToggle caret size="sm" />
      <DropdownMenu>
        {items.map(item => (
          <DropdownItem key={item.key} {...item.handlers}>{item.text}</DropdownItem>
        ))}
      </DropdownMenu>
    </ButtonDropdown>
  );
};

export default PortButtonDropdown;
