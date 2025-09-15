
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { PreOrderForm } from "@/app/pre-order/pre-order-form";

interface PreOrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PreOrderModal({ open, onOpenChange }: PreOrderModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-headline">Pre-Order for Your Event</DialogTitle>
          <DialogDescription>
             Plan ahead for your special occasion. Select your desired items and date, and we'll handle the rest.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6">
          <PreOrderForm />
        </div>
      </DialogContent>
    </Dialog>
  );
}
