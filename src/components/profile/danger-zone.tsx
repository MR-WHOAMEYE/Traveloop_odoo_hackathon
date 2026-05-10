import * as React from "react"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Modal } from "@/src/components/ui/modal"
import { useNavigate } from "react-router-dom"

export function DangerZone() {
  const [open, setOpen] = React.useState(false);
  const [confirmText, setConfirmText] = React.useState("");
  const navigate = useNavigate();

  const handleDelete = () => {
    // Perform deletion logic
    setOpen(false);
    navigate("/auth");
  };

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) setConfirmText("");
  };

  return (
    <div className="mt-8 mb-12">
      <h2 className="text-xs font-medium uppercase tracking-widest text-accent-danger mb-4 px-2">Danger Zone</h2>
      
      <div className="bg-bg-secondary border border-accent-danger/20 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-medium text-text-primary">Delete Account</h3>
          <p className="text-xs text-text-muted mt-0.5">This will permanently erase all your trips, data, and settings.</p>
        </div>
        
        <Modal 
          open={open} 
          onOpenChange={handleOpenChange}
          trigger={<Button variant="ghost" size="sm" className="bg-accent-danger/10 text-accent-danger hover:bg-accent-danger/20 whitespace-nowrap">Delete Account</Button>}
          title="Are you absolutely sure?"
          description="This action cannot be undone. All trips, itineraries, and personal data will be permanently removed."
        >
          <div className="mt-4 space-y-4">
            <p className="text-sm text-text-primary font-medium">Please type <span className="font-bold text-accent-danger select-all">DELETE</span> to confirm.</p>
            <Input 
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="DELETE"
              className="border-accent-danger/50 focus-visible:ring-accent-danger"
            />
            
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="ghost" onClick={() => handleOpenChange(false)}>Cancel</Button>
              <Button 
                variant="ghost"
                className="bg-accent-danger text-white hover:bg-accent-danger/90 disabled:opacity-50"
                disabled={confirmText !== "DELETE"}
                onClick={handleDelete}
              >
                Delete Account
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
