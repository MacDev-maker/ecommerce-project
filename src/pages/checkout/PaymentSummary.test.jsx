import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { PaymentSummary } from './PaymentSummery';
import { useLocation } from 'react-router';

vi.mock('axios');

describe('PaymentSummary component', () => {
  let loadCart;
  let paymentSummary;
  let user;

  beforeEach(() => {
    loadCart = vi.fn();

    paymentSummary = {
      totalItems: 3,
      productCostCents: 4989,
      shippingCostCents: 499,
      totalCostBeforeTaxCents: 5488,
      taxCents: 549,
      totalCostCents: 6037
    }
    user = userEvent.setup();
  });

  it('displays values', () => {
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
      </MemoryRouter>
    );
    const paymentSummaryCost = screen.getByTestId('payment-summary-product-cost');
    const paymentSummaryShipping = screen.getByTestId('payment-summary-shipping');
    const paymentSummaryBeforeTax = screen.getByTestId('payment-summary-before-tax');
    const paymentTax = screen.getByTestId('payment-summary-tax');
    const paymentTotal = screen.getByTestId('payment-summary-total');

    expect(
      screen.getByText('Items (3):')
    ).toBeInTheDocument();

    expect(
      within(paymentSummaryCost)
        .getByText('$49.89')
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('payment-summary-shipping')
    ).toHaveTextContent('$4.99');

    expect(
      screen.getByTestId('payment-summary-before-tax')
    ).toHaveTextContent('$54.88');

    expect(
      screen.getByTestId('payment-summary-tax')
    ).toHaveTextContent('$5.49');

    expect(
      screen.getByTestId('payment-summary-total')
    ).toHaveTextContent('$60.37');
  });

  it('clicks place order button', async () => {
    function Location() {
      const location = useLocation();

      return <div data-testid="url-path">{location.pathname}</div>
    }

    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        <Location />
      </MemoryRouter>
    );

    const buttonOrder = screen.getByTestId('place-order-button');
    await user.click(buttonOrder);

    expect(loadCart).toHaveBeenCalled();
    expect(
      screen.getByTestId('url-path')
    ).toHaveTextContent('/orders')
  });
});