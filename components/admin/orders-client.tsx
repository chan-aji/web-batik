"use client";

import { useEffect, useState } from "react";
import { MessageCircle, ShoppingBag } from "lucide-react";

import type { OrderLog } from "@/lib/admin-types";
import { getClientOrders } from "@/lib/client-store";

export function OrdersClient() {
  const [orders, setOrders] = useState<OrderLog[]>([]);

  useEffect(() => {
    const load = async () => setOrders(await getClientOrders());
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="admin-page-heading">
        <div>
          <p>Pesanan</p>
          <h2>Order WhatsApp</h2>
        </div>
      </div>

      <section className="admin-card p-6">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="grid h-28 w-28 place-items-center rounded-[2rem] bg-[color:rgba(103,30,47,0.08)] text-[color:var(--admin-maroon)]">
            <MessageCircle className="h-12 w-12" />
          </div>
          <div>
            <h3 className="font-heading text-4xl text-[color:var(--admin-ink)]">Siap untuk Riwayat Pesanan</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[color:var(--admin-muted)]">
              Website publik saat ini mengarahkan pemesanan ke WhatsApp. Halaman ini disiapkan sebagai pusat riwayat manual atau integrasi order backend saat database sungguhan ditambahkan.
            </p>
          </div>
        </div>
      </section>

      {orders.length === 0 ? (
        <div className="admin-empty-state">
          <ShoppingBag className="mx-auto mb-3 h-8 w-8 text-[color:var(--admin-maroon)]" />
          Belum ada log pesanan lokal. Integrasi order dapat ditambahkan saat sistem checkout atau webhook WhatsApp tersedia.
        </div>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <article key={order.id} className="admin-card p-5">
              <h3 className="font-heading text-2xl text-[color:var(--admin-ink)]">{order.customerName}</h3>
              <p className="mt-2 text-sm text-[color:var(--admin-muted)]">
                {order.orderType} · {order.category} · {order.quantity}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
