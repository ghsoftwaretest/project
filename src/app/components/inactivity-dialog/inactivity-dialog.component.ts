import { Component, Inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-inactivity-dialog",
  templateUrl: "./inactivity-dialog.component.html",
  styleUrls: ["./inactivity-dialog.component.scss"],
})
export class InactivityDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<InactivityDialogComponent>,
  ) {}

  intervalActive: boolean = true;

  intervalDuration = setTimeout(() => {
    this.intervalActive = false;
  }, this.data[3]);

  onConfirmClick(): void {
    this.dialogRef.close(true);
  }
}
