package com.fsad.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.fsad.backend.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByUsername(String username);
}