package com.aifarm.mentor.dto;

import com.aifarm.mentor.entity.Role;
import lombok.Data;

@Data
public class SignupRequest {
    private String username;
    private String email;
    private String password;
    private String fullName;
    private Role role;
}
