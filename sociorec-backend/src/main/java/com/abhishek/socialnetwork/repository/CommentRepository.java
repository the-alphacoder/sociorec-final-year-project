package com.abhishek.socialnetwork.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.abhishek.socialnetwork.entity.CommentEntity;

@Repository
public interface CommentRepository extends MongoRepository<CommentEntity, String> {
    
}