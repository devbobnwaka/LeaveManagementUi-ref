import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";

import { toast } from "sonner";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { ErrorMap } from "@/types/error";
import { apiService } from "@/api/apiService";

const AddLeaveType = () => {
  const [accrualEnabled, setAccrualEnabled] = useState(false);
  const [carryForwardAllowed, setCarryForwardAllowed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<ErrorMap>({});
  const [open, setOpen] = useState(false);

  const resetForm = (form: HTMLFormElement) => {
    form.reset();
    setAccrualEnabled(false);
    setCarryForwardAllowed(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const formElement = e.currentTarget;

    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());

      const newErrors: ErrorMap = {};

      if (!data.name) {
        newErrors.name = "Leave type name is required";
      }

      if (!data.default_days) {
        newErrors.default_days = "Default days is required";
      }

      if (
        !data.max_consecutive_days ||
        Number(data.max_consecutive_days) > Number(data.default_days)
      ) {
        newErrors.max_consecutive_days =
          "Max consecutive days is required and must be less or equal to default days";
      }

      if (accrualEnabled && !data.accrual_frequency) {
        newErrors.accrual_frequency = "Select an accrual frequency";
      }

      if (carryForwardAllowed && !data.carry_forward_limit) {
        newErrors.carry_forward_limit = "Carry forward limit is required";
      }

      if (carryForwardAllowed && !data.carry_forward_expiry_month) {
        newErrors.carry_forward_expiry_month =
          "Carry forward limit is required";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setLoading(false);
        return;
      }

      const endpoint = "/leave/type/";
      await apiService.create(endpoint, data);

      //SUCCESS ACTIONS
      resetForm(formElement);
      setOpen(false);
      toast.success(`${data.name} has been created successfully!`);
      setLoading(false);
    } catch (error: any) {
      console.error("Error creating leave type:", error);
      if (error.status === 403) {
        setErrors({
          form: "You do not have permission to create a leave type.",
        });
        toast.error("Permission denied.");
      } else if (error.status === 400) {
        const message =
          error.response?.data?.name?.[0] || "Invalid data provided.";
        setErrors({ form: message });
        toast.error(message);
      } else {
        setErrors({ form: "An unexpected error occurred." });
        toast.error("An unexpected error occurred.");
      }
      setLoading(false);
    }
  };

  return (
    <Dialog modal open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus className="mr-1 w-4 h-4" /> Add Leave Type
        </Button>
      </DialogTrigger>

      <DialogContent
        className="sm:max-w-[700px]"
        onInteractOutside={(e) => {
          e.preventDefault();
        }}
      >
        <form onSubmit={handleSubmit} method="POST">
          <DialogHeader>
            <DialogTitle>
              Add Leave Type{" "}
              <span className="text-gray-500 text-xs">
                {" "}
                (Fill in leave type details and submit.)
              </span>
            </DialogTitle>
            <DialogDescription>
              {/* Fill in leave type details and submit. */}
            </DialogDescription>
          </DialogHeader>

          {errors.form && <p className="text-red-500 text-xs">{errors.form}</p>}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
            {/* Column 1 */}
            <div className="space-y-4">
              <div className="grid gap-3">
                <Label htmlFor="name">Leave Type Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Annual Leave"
                  className={errors.name ? "border-red-500" : ""}
                />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  name="description"
                  placeholder="Optional"
                />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="default_days">Default Days Per Year</Label>
                <Input
                  id="default_days"
                  name="default_days"
                  type="number"
                  className={errors.default_days ? "border-red-500" : ""}
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="accrual_enabled"
                  name="accrual_enabled"
                  checked={accrualEnabled}
                  onChange={(e) => setAccrualEnabled(e.target.checked)}
                />
                <Label htmlFor="accrual_enabled">Accrual Enabled</Label>
              </div>

              {accrualEnabled && (
                <>
                  <div className="grid gap-3">
                    <Label htmlFor="accrual_frequency">Accrual Frequency</Label>
                    <select
                      name="accrual_frequency"
                      className={`border p-2 rounded-md ${
                        errors.accrual_frequency ? "border-red-500" : ""
                      }`}
                    >
                      <option value="MONTHLY">Monthly</option>
                      <option value="QUARTERLY">Quarterly</option>
                      <option value="ANNUALLY">Annually</option>
                    </select>
                  </div>

                  {/* <div className="grid gap-3">
                    <Label htmlFor="accrual_rate">Accrual Rate</Label>
                    <Input
                      id="accrual_rate"
                      name="accrual_rate"
                      type="number"
                      step="0.01"
                      placeholder="e.g. 1.67"
                    />
                  </div> */}
                </>
              )}
            </div>

            {/* Column 2 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="requires_approval"
                  name="requires_approval"
                  defaultChecked
                />
                <Label htmlFor="requires_approval">Requires Approval</Label>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="carry_forward_allowed"
                  name="carry_forward_allowed"
                  checked={carryForwardAllowed}
                  onChange={(e) => setCarryForwardAllowed(e.target.checked)}
                />
                <Label htmlFor="carry_forward_allowed">
                  Carry Forward Allowed
                </Label>
              </div>

              {carryForwardAllowed && (
                <>
                  <div className="grid gap-3">
                    <Label htmlFor="carry_forward_limit">
                      Carry Forward Limit
                    </Label>
                    <Input
                      id="carry_forward_limit"
                      name="carry_forward_limit"
                      type="number"
                      className={
                        errors.carry_forward_limit ? "border-red-500" : ""
                      }
                    />
                  </div>

                  <div className="grid gap-3">
                    <Label htmlFor="carry_forward_expiry_month">
                      Carry Forward Expiry Month (1–12)
                    </Label>
                    <Input
                      id="carry_forward_expiry_month"
                      name="carry_forward_expiry_month"
                      type="number"
                      min="1"
                      max="12"
                      className={
                        errors.carry_forward_expiry_month
                          ? "border-red-500"
                          : ""
                      }
                    />
                  </div>
                </>
              )}

              <div className="flex items-center gap-2">
                <input type="checkbox" id="encashable" name="encashable" />
                <Label htmlFor="encashable">Encashable</Label>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="requires_documentation"
                  name="requires_documentation"
                />
                <Label htmlFor="requires_documentation">
                  Requires Documentation
                </Label>
              </div>

              <div className="grid gap-3">
                <Label htmlFor="max_consecutive_days">
                  Max Consecutive Days
                </Label>
                <Input
                  id="max_consecutive_days"
                  name="max_consecutive_days"
                  type="number"
                  className={
                    errors.max_consecutive_days ? "border-red-500" : ""
                  }
                />
              </div>

              <div className="grid gap-3">
                <Label htmlFor="gender_restriction">Gender Restriction</Label>
                <select
                  name="gender_restriction"
                  className="border p-2 rounded-md"
                >
                  <option value="ALL">All</option>
                  <option value="MALE">Male Only</option>
                  <option value="FEMALE">Female Only</option>
                </select>
              </div>
            </div>
          </div>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Spinner /> Submitting...
                </>
              ) : (
                "Submit"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddLeaveType;
