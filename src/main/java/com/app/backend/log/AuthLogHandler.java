package com.app.backend.log;

import com.app.backend.dto.request.SignInRequest;
import com.app.backend.dto.request.SignUpRequest;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(2)
public class AuthLogHandler {
    Logger logger = LoggerFactory.getLogger(AuthLogHandler.class);

    @Before("execution(* com.app.backend.controller.AuthController.authenticateUser(..))")
    public void beforeAuthenticateUser(JoinPoint joinPoint) {
        Object[] args = joinPoint.getArgs();
        if (args.length > 0) {
            SignInRequest signInRequest = (SignInRequest) args[0];
            logger.info("Authenticating user with email: " + signInRequest.getEmail());
        }
    }

    @Before("execution(* com.app.backend.controller.AuthController.registerUser(..))")
    public void beforeRegisterUser(JoinPoint joinPoint) {
        Object[] args = joinPoint.getArgs();
        if (args.length > 0) {
            SignUpRequest signUpRequest = (SignUpRequest) args[0];
            logger.info("Registering user with email: " + signUpRequest.getEmail() + ", name: " + signUpRequest.getName());
        }
    }


}
