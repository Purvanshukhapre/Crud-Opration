package com.usermanagement.entity.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.usermanagement.entity.UserEntity;

@Repository
public interface userRepo extends JpaRepository<UserEntity, Integer> {

}
