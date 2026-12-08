package online.iplanterp.plant.domain.user;

public enum UserRole {
    IMPLANTADOR("implantador"),
    USER("user");

    private String role;

    UserRole(String role){
        this.role = role;
    }

    public String getRole(){
        return role;
    }
}
