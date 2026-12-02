import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/design/ui/alert-dialog"

export function AlertDialogNested({ forceOverlay = false }: { forceOverlay?: boolean }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger>Review Account</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Update account?</AlertDialogTitle>
        <AlertDialogDescription>You can change your account settings.</AlertDialogDescription>
        <AlertDialogCancel>Keep Settings</AlertDialogCancel>
        <AlertDialog>
          <AlertDialogTrigger>Review Email</AlertDialogTrigger>
          <AlertDialogPortal>
            <AlertDialogOverlay forceRender={forceOverlay} />
            <AlertDialogContent>
              <AlertDialogTitle>Update email?</AlertDialogTitle>
              <AlertDialogDescription>Future notices use this email address.</AlertDialogDescription>
              <AlertDialogCancel>Keep Email</AlertDialogCancel>
            </AlertDialogContent>
          </AlertDialogPortal>
        </AlertDialog>
      </AlertDialogContent>
    </AlertDialog>
  )
}
