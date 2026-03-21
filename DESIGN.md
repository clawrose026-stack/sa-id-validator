# SA ID Validator - Design Document

## Project
South African ID Number Validator Website

## Color Palette
- Primary: #0F172A (slate-900)
- Success: #10B981 (emerald-500)
- Error: #EF4444 (red-500)
- Background: #F8FAFC (slate-50)
- Card: #FFFFFF
- Border: #E2E8F0 (slate-200)

## Typography
- Font: Inter (system fallback)
- Heading: font-bold text-2xl
- Body: text-base
- Small: text-sm text-slate-500

## Spacing
- Container max-width: 640px (max-w-xl)
- Card padding: p-6
- Gap between elements: gap-4
- Input height: h-14

## Components

### Input Section
- Large centered input field
- 13-digit numeric input
- Real-time validation indicator (icon)
- Placeholder: "Enter 13-digit ID number"

### Results Card (shown when valid)
- Green border-left (4px)
- Grid layout for data:
  - Birth Date
  - Gender (with icon)
  - Citizenship
  - Age
- Copy button

### Error Display (shown when invalid)
- Red border-left (4px)
- List of validation errors

### Sample IDs Section
- Clickable chips
- 8001015009087 (Male, 1980)
- 0012310001081 (Female, 2000)

## Layout
```
[Container centered]
  [Heading]
  [Input Field]
  [Results Card OR Error Display]
  [Sample IDs]
```

## Validation Rules
1. Exactly 13 digits
2. Valid date (YYMMDD)
3. Gender digit 0-9
4. Citizenship 0 or 1
5. Luhn checksum valid

## Sample Valid IDs
- 8001015009087 (Male, born 1980-01-01, SA citizen)
- 0012310001081 (Female, born 2000-12-31, SA citizen)

## Mood
Clean, official, trustworthy
