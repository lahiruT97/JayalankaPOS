using Microsoft.EntityFrameworkCore;
using JayalankaPOS.Server.Models;
using Microsoft.AspNetCore.Identity;

namespace JayalankaPOS.Server.Data
{
    public class JayalankaDbContext : DbContext
    {
        public JayalankaDbContext(DbContextOptions<JayalankaDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed initial users
            var hasher = new PasswordHasher<User>();
            
            var admin = new User
            {
                Id = 1,
                Username = "admin",
                Role = "Admin",
                FullName = "Jayalanka Admin"
            };
            admin.PasswordHash = hasher.HashPassword(admin, "admin123");

            var user = new User
            {
                Id = 2,
                Username = "user",
                Role = "User",
                FullName = "Jayalanka Cashier"
            };
            user.PasswordHash = hasher.HashPassword(user, "user123");

            modelBuilder.Entity<User>().HasData(admin, user);
        }
    }
}
