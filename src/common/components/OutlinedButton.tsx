import { Button, type ButtonProps } from '@mui/material';

export function OutlinedButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button {...props} variant="outlined" />;
}
