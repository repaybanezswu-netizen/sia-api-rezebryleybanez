--3. Reze Bryle Ybanez Create Order Items Table
CREATE TABLE public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid()
    ,order_id UUID NOT NULL REFERENCES public.orders(order_id) ON DELETE RESTRICT
    ,item_id UUID NOT NULL REFERENCES public.items(item_id) ON DELETE RESTRICT
    ,quantity INTEGER NOT NULL DEFAULT 0 CHECK(quantity >= 0)
    ,unit_price NUMERIC(10,2) NOT NULL CHECK (unit_price >= 0)
);