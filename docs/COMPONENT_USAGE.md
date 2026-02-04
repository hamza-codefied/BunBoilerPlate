# Component Usage Examples

This document provides usage examples for all core UI components.

## Button

### Basic Usage

```tsx
import { Button } from '@components/Button';

<Button>Click me</Button>
```

### Variants

```tsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="danger">Danger</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="unknown">Custom Styled</Button>
```

### Sizes

```tsx
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

### Loading State

```tsx
<Button loading={true}>Loading...</Button>
```

### Disabled State

```tsx
<Button disabled>Disabled</Button>
```

## Input

### Text Input

```tsx
import { Input } from '@components/Input';

<Input type="text" placeholder="Enter your name" />
```

### Number Input

```tsx
<Input type="number" placeholder="Enter a number" />
```

### Password Input

```tsx
<Input type="password" placeholder="Enter password" />
```

### Textarea

```tsx
<Input type="textarea" rows={4} placeholder="Enter message" />
```

### Code Input (Numeric)

```tsx
<Input
  codeType="numeric"
  codeLength={6}
  placeholder="Enter 6-digit code"
/>
```

### Code Input (Alphanumeric)

```tsx
<Input
  codeType="alphanumeric"
  codeLength={8}
  placeholder="Enter 8-character code"
/>
```

### With Error

```tsx
<Input
  type="text"
  error="This field is required"
  placeholder="Enter text"
/>
```

## Select

### Basic Select

```tsx
import { Select } from '@components/Select';

<Select
  options={[
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
    { value: '3', label: 'Option 3' },
  ]}
  defaultValue="1"
/>
```

### With Disabled Options

```tsx
<Select
  options={[
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2', disabled: true },
    { value: '3', label: 'Option 3' },
  ]}
/>
```

### With Error

```tsx
<Select
  options={options}
  error="Please select an option"
/>
```

## MultiSelect

### Basic MultiSelect

```tsx
import { MultiSelect } from '@components/MultiSelect';

const [selected, setSelected] = useState<string[]>([]);

<MultiSelect
  options={[
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
    { value: '3', label: 'Option 3' },
  ]}
  value={selected}
  onChange={setSelected}
  placeholder="Select multiple options"
/>
```

### With Search

The MultiSelect component includes built-in search functionality.

## Tab

### Basic Tabs

```tsx
import { Tabs, TabList, Tab, TabPanel } from '@components/Tab';

<Tabs defaultValue="tab1">
  <TabList>
    <Tab value="tab1">Tab 1</Tab>
    <Tab value="tab2">Tab 2</Tab>
    <Tab value="tab3">Tab 3</Tab>
  </TabList>
  <TabPanel value="tab1">Content 1</TabPanel>
  <TabPanel value="tab2">Content 2</TabPanel>
  <TabPanel value="tab3">Content 3</TabPanel>
</Tabs>
```

## Table

### Basic Table

```tsx
import { Table } from '@components/Table';

const data = [
  { id: 1, name: 'John', email: 'john@example.com' },
  { id: 2, name: 'Jane', email: 'jane@example.com' },
];

<Table
  data={data}
  columns={[
    { key: 'name', header: 'Name', sortable: true },
    { key: 'email', header: 'Email', sortable: true },
  ]}
/>
```

### With Custom Render

```tsx
<Table
  data={data}
  columns={[
    { key: 'name', header: 'Name' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <span className={row.status === 'active' ? 'text-green-500' : 'text-red-500'}>
          {row.status}
        </span>
      ),
    },
  ]}
/>
```

### With Pagination

```tsx
<Table
  data={largeDataset}
  columns={columns}
  pageSize={10}
/>
```

## Pagination

### Standalone Pagination

```tsx
import { Pagination } from '@components/Pagination';

const [currentPage, setCurrentPage] = useState(1);

<Pagination
  currentPage={currentPage}
  totalPages={10}
  onPageChange={setCurrentPage}
/>
```

## Container

### Basic Container

```tsx
import { Container } from '@components/Container';

<Container>
  <p>Content here</p>
</Container>
```

### With Max Width

```tsx
<Container maxWidth="sm">Small container</Container>
<Container maxWidth="md">Medium container</Container>
<Container maxWidth="lg">Large container</Container>
<Container maxWidth="xl">Extra large container</Container>
<Container maxWidth="2xl">2X large container</Container>
<Container maxWidth="full">Full width</Container>
```

## Section

### Basic Section

```tsx
import { Section } from '@components/Section';

<Section>
  <p>Section content</p>
</Section>
```

### With Title and Description

```tsx
<Section
  title="Section Title"
  description="This is a description of the section"
>
  <p>Section content</p>
</Section>
```

## Divider

### Horizontal Divider

```tsx
import { Divider } from '@components/Divider';

<Divider />
```

### Vertical Divider

```tsx
<div className="flex">
  <div>Left content</div>
  <Divider orientation="vertical" />
  <div>Right content</div>
</div>
```

## Form Example

### Complete Form

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Select } from '@components';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  country: z.string().min(1, 'Country is required'),
});

type FormData = z.infer<typeof schema>;

function MyForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        type="text"
        placeholder="Name"
        {...register('name')}
        error={errors.name?.message}
      />
      <Input
        type="text"
        placeholder="Email"
        {...register('email')}
        error={errors.email?.message}
      />
      <Select
        options={[
          { value: 'us', label: 'United States' },
          { value: 'uk', label: 'United Kingdom' },
        ]}
        {...register('country')}
        error={errors.country?.message}
      />
      <Button type="submit">Submit</Button>
    </form>
  );
}
```

