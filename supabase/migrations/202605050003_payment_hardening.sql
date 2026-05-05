create unique index if not exists idx_orders_razorpay_order_id_unique
  on public.orders(razorpay_order_id)
  where razorpay_order_id is not null;

create unique index if not exists idx_orders_razorpay_payment_id_unique
  on public.orders(razorpay_payment_id)
  where razorpay_payment_id is not null;

create unique index if not exists idx_purchases_one_active_all_access
  on public.purchases(user_id, access_type)
  where is_active = true and access_type = 'all_access';

create index if not exists idx_orders_status_created_at on public.orders(status, created_at);
create index if not exists idx_orders_user_created_at on public.orders(user_id, created_at);
create index if not exists idx_prompt_examples_pack_prompt on public.prompt_examples(pack_id, prompt_id);
