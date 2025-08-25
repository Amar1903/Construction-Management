from django.db import models

# Define the Project model FIRST
class Project(models.Model):
    client_name = models.CharField(max_length=200, default="Unknown Client")
    client_contact = models.CharField(max_length=200, default="0000000000")
    name = models.CharField(max_length=200)
    location = models.CharField(max_length=200, default="Unknown Location")
    status = models.CharField(max_length=50, default="active")
    estimation_date = models.DateField(null=True, blank=True)
    estimation_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    start_date = models.DateField()
    end_date = models.DateField()
    key_handover = models.DateField(null=True, blank=True)
    description = models.TextField()

    def __str__(self):
        return self.name


# Define MaterialEntry AFTER Project
class MaterialEntry(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="materials", null=True, blank=True)
    date = models.DateField()
    opening_balance = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    credit = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    expenses = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    closing_balance = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    def save(self, *args, **kwargs):
        # Auto-set opening balance as previous closing balance
        previous_entry = MaterialEntry.objects.filter(project=self.project).order_by('-date').first()
        self.opening_balance = previous_entry.closing_balance if previous_entry else 0
        self.closing_balance = self.opening_balance + self.credit - self.expenses
        super(MaterialEntry, self).save(*args, **kwargs)

    def __str__(self):
        return f"Material Entry on {self.date} for {self.project.name if self.project else 'Unknown Project'}"


