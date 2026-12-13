from django.db import models

class Department(models.Model):
    name = models.CharField(max_length=120, unique=True)
    code = models.CharField(max_length=20, unique=True)
    def __str__(self):
        return f"{self.code} - {self.name}"

class StudentProfile(models.Model):
    user = models.OneToOneField("auth.User", on_delete=models.CASCADE)
    enrollment_no = models.CharField(max_length=40, unique=True)
    department = models.ForeignKey(Department, on_delete=models.PROTECT)
    semester = models.PositiveSmallIntegerField(default=1)
    cgpa = models.DecimalField(max_digits=4, decimal_places=2, default=0)
    active_backlogs = models.PositiveSmallIntegerField(default=0)
    def __str__(self):
        return self.enrollment_no

class TeacherProfile(models.Model):
    user = models.OneToOneField("auth.User", on_delete=models.CASCADE)
    employee_id = models.CharField(max_length=40, unique=True)
    department = models.ForeignKey(Department, on_delete=models.PROTECT)
    is_hod = models.BooleanField(default=False)
    def __str__(self):
        return self.employee_id

class Notice(models.Model):
    PRIORITIES = [("normal", "Normal"), ("important", "Important"), ("urgent", "Urgent")]
    title = models.CharField(max_length=180)
    message = models.TextField()
    priority = models.CharField(max_length=12, choices=PRIORITIES, default="normal")
    audience = models.CharField(max_length=30, default="all")
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self):
        return self.title

class PlacementDrive(models.Model):
    company = models.CharField(max_length=140)
    role = models.CharField(max_length=140)
    package_lpa = models.DecimalField(max_digits=6, decimal_places=2)
    minimum_cgpa = models.DecimalField(max_digits=4, decimal_places=2)
    allowed_branches = models.CharField(max_length=250, help_text="Comma-separated department codes")
    max_active_backlogs = models.PositiveSmallIntegerField(default=0)
    deadline = models.DateField()
    def __str__(self):
        return f"{self.company} - {self.role}"
