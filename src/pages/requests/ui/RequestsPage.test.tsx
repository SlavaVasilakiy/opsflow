import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import RequestsPage from './RequestsPage';

afterEach(() => {
  cleanup();
});

test('shows the operator button', () => {
  render(<RequestsPage />);

  const button = screen.getByRole('button', { name: 'Operator' });
  expect(button).toBeTruthy();
});

test('shows the same queued request to the operator and the employee', () => {
  render(<RequestsPage />);

  fireEvent.click(screen.getByRole('button', { name: 'Operator' }));
  fireEvent.change(screen.getByLabelText('Service'), { target: { value: 'Test service' } });
  fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Test description' } });
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
  fireEvent.click(screen.getByRole('button', { name: 'View details' }));
  const operatorRow = screen.getByText('Service: Test service').closest('li');
  const operatorId = within(operatorRow!).getByText(/^ID:/).textContent;
  expect(within(operatorRow!).getByText('Status: Queued')).toBeTruthy();

  fireEvent.click(screen.getByRole('button', { name: 'Employee: Anna' }));
  const queue = screen.getByRole('heading', { name: 'IT queue' }).nextElementSibling;
  const annaRow = within(queue as HTMLElement)
    .getByText('Service: Test service')
    .closest('li');
  const annaId = within(annaRow!).getByText(/^ID:/).textContent;
  expect(annaId).toBe(operatorId);
  expect(within(annaRow!).getByText('Status: Queued')).toBeTruthy();
});

test('shows a service validation error and preserves the description', () => {
  render(<RequestsPage />);

  fireEvent.click(screen.getByRole('button', { name: 'Operator' }));
  const service = screen.getByLabelText('Service') as HTMLInputElement;
  const description = screen.getByLabelText('Description') as HTMLTextAreaElement;
  fireEvent.change(service, { target: { value: '   ' } });
  fireEvent.change(description, {
    target: { value: 'Need access' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));

  const error = screen.getByText('Service required');
  expect(error).toBeTruthy();
  expect(description.value).toBe('Need access');
  expect(screen.getByText('Requests list empty')).toBeTruthy();

  fireEvent.change(service, { target: { value: 'VPN' } });
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
  expect(screen.queryByText('Service required')).toBeNull();

  fireEvent.click(screen.getByRole('button', { name: 'View details' }));
  expect(screen.getAllByText('Service: VPN').length).toBe(1);
});

test('request goes from creation to completion', () => {
  render(<RequestsPage />);

  fireEvent.click(screen.getByRole('button', { name: 'Operator' }));
  fireEvent.change(screen.getByLabelText('Service'), { target: { value: 'VPN' } });
  fireEvent.change(screen.getByLabelText('Description'), {
    target: { value: 'Troubles with connection' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
  fireEvent.click(screen.getByRole('button', { name: 'View details' }));
  const operatorRow = screen.getByText('Service: VPN').closest('li');
  const operatorId = within(operatorRow!).getByText(/^ID:/).textContent;

  fireEvent.click(screen.getByRole('button', { name: 'Employee: Anna' }));
  const queue = screen.getByRole('heading', { name: 'IT queue' }).nextElementSibling;
  const annaRow = within(queue as HTMLElement)
    .getByText('Service: VPN')
    .closest('li');
  fireEvent.click(within(annaRow!).getByRole('button', { name: 'Start work' }));

  const currentQueue = screen.getByRole('heading', { name: 'IT queue' })
    .nextElementSibling as HTMLElement;
  expect(within(currentQueue).queryByText(operatorId!.trim())).toBeNull();

  const teamList = screen.getByRole('heading', { name: 'Team requests' })
    .nextElementSibling as HTMLElement;
  const teamRow = within(teamList).getByText('Service: VPN').closest('li');
  fireEvent.change(within(teamRow!).getByRole('combobox', { name: 'Outcome' }), {
    target: { value: 'Assistance Provided' },
  });
  fireEvent.change(within(teamRow!).getByRole('textbox', { name: 'Resolution' }), {
    target: { value: 'VPN configured' },
  });
  expect(within(teamRow!).getByText('Status: In Progress')).toBeTruthy();

  fireEvent.click(within(teamRow!).getByRole('button', { name: 'Complete' }));
  fireEvent.click(screen.getByRole('button', { name: 'Operator' }));
  fireEvent.click(screen.getByRole('button', { name: 'View details' }));
  const operatorList = screen.getByRole('heading', { name: 'Your requests' })
    .nextElementSibling as HTMLElement;
  const currentOperatorRow = within(operatorList).getByText('Service: VPN').closest('li');
  const currentId = within(currentOperatorRow!).getByText(/^ID:/).textContent;
  expect(within(currentOperatorRow!).getByText('Status: Completed')).toBeTruthy();
  expect(within(currentOperatorRow!).getByText('Outcome: Assistance Provided')).toBeTruthy();
  expect(within(currentOperatorRow!).getByText('Resolution: VPN configured')).toBeTruthy();
  expect(within(currentOperatorRow!).getByText('Completed by: Anna')).toBeTruthy();
  expect(currentId).toBe(operatorId);
});

test('an employee cannot take their own request', () => {
  render(<RequestsPage />);

  fireEvent.click(screen.getByRole('button', { name: 'Employee: Anna' }));

  const queue = screen.getByRole('heading', { name: 'IT queue' }).nextElementSibling as HTMLElement;

  const annaRequest = within(queue).getByText('Service: Test service name').closest('li')!;

  expect(within(annaRequest).queryByRole('button', { name: 'Start work' })).toBeNull();

  expect(within(annaRequest).getByText('Status: Queued')).toBeTruthy();

  fireEvent.click(screen.getByRole('button', { name: 'Employee: Vasya' }));

  const vasyaQueue = screen.getByRole('heading', { name: 'IT queue' })
    .nextElementSibling as HTMLElement;

  const requestInQueue = within(vasyaQueue).getByText('Service: Test service name').closest('li')!;

  fireEvent.click(within(requestInQueue).getByRole('button', { name: 'Start work' }));

  const teamList = screen.getByRole('heading', { name: 'Team requests' })
    .nextElementSibling as HTMLElement;

  const requestInTeam = within(teamList).getByText('Service: Test service name').closest('li')!;

  expect(within(requestInTeam).getByText('Status: In Progress')).toBeTruthy();
  expect(within(requestInTeam).getByText('Assigned to: Vasya')).toBeTruthy();
});

test('only the assignee can complete a request', () => {
  render(<RequestsPage />);

  // Оператор создаёт заявку
  fireEvent.click(screen.getByRole('button', { name: 'Operator' }));
  fireEvent.change(screen.getByLabelText('Service'), {
    target: { value: 'VPN' },
  });
  fireEvent.change(screen.getByLabelText('Description'), {
    target: { value: 'Need VPN access' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));

  // Анна берёт её в работу
  fireEvent.click(screen.getByRole('button', { name: 'Employee: Anna' }));

  const queue = screen.getByRole('heading', { name: 'IT queue' }).nextElementSibling as HTMLElement;

  const requestInQueue = within(queue).getByText('Service: VPN').closest('li')!;

  fireEvent.click(within(requestInQueue).getByRole('button', { name: 'Start work' }));

  const teamList = screen.getByRole('heading', { name: 'Team requests' })
    .nextElementSibling as HTMLElement;

  const annaRow = within(teamList).getByText('Service: VPN').closest('li')!;

  // Анна видит форму
  expect(within(annaRow).getByLabelText('Outcome')).toBeTruthy();

  // Вася видит заявку, но не форму завершения
  fireEvent.click(screen.getByRole('button', { name: 'Employee: Vasya' }));

  const vasyaTeamList = screen.getByRole('heading', { name: 'Team requests' })
    .nextElementSibling as HTMLElement;

  const vasyaRow = within(vasyaTeamList).getByText('Service: VPN').closest('li')!;

  expect(within(vasyaRow).queryByLabelText('Outcome')).toBeNull();

  // Анна завершает заявку
  fireEvent.click(screen.getByRole('button', { name: 'Employee: Anna' }));

  const annaTeamList = screen.getByRole('heading', { name: 'Team requests' })
    .nextElementSibling as HTMLElement;

  const currentAnnaRow = within(annaTeamList).getByText('Service: VPN').closest('li')!;

  fireEvent.change(within(currentAnnaRow).getByLabelText('Outcome'), {
    target: { value: 'Assistance Provided' },
  });
  fireEvent.change(within(currentAnnaRow).getByLabelText('Resolution'), {
    target: { value: 'VPN configured' },
  });
  fireEvent.click(within(currentAnnaRow).getByRole('button', { name: 'Complete' }));

  expect(within(currentAnnaRow).getByText('Status: Completed')).toBeTruthy();
  expect(within(currentAnnaRow).queryByLabelText('Outcome')).toBeNull();
});
