-- Create function to send notification on shipment status change
create or replace function public.notify_shipment_status_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Only create notification if status changed
  if old.status is distinct from new.status then
    insert into public.notifications (user_id, shipment_id, message)
    values (
      new.client_id,
      new.id,
      'Your shipment status has been updated to: ' || new.status
    );
  end if;

  return new;
end;
$$;

-- Create trigger for shipment status changes
drop trigger if exists on_shipment_status_change on public.shipments;

create trigger on_shipment_status_change
  after update on public.shipments
  for each row
  execute function public.notify_shipment_status_change();
