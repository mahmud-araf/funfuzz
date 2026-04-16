package com.app.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "reset_pass_codes", uniqueConstraints = {@UniqueConstraint(columnNames = {"email"})})
public class ResetPasswordCode {

    @Id
    private String email;

    private String code;
    
}
