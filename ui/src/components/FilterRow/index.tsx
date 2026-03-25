import { Grid, GridRowProps } from '../Grid';

export const FilterRow = (props: GridRowProps) => (

  <Grid.Row 
    variant="flex" 
    gap={2} 
    mt={3} 
    {...props} 
  />

);