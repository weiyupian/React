import { OrderHeader } from "./OrderHeader";
import { OrderDetailesGrid } from "./OrderDetailsGrid";

export function OrdersGrid({ orders }) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div key={order.id} className="order-container">

            <OrderHeader order={order} />

            <OrderDetailesGrid order={order} />
          </div>
        );
      })}
    </div>
  );
}