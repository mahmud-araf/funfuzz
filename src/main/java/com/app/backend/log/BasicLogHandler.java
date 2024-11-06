package com.app.backend.log;


import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(1)
public class BasicLogHandler {
    private final Logger logger = LoggerFactory.getLogger(BasicLogHandler.class);
    private ThreadLocal<Long> startTime = new ThreadLocal<>();

    @Before("execution(* com.app.backend.controller..*(..))")
    public void before(JoinPoint joinPoint) {
        logger.info("Starting - " + joinPoint.getSignature());
        startTime.set(System.currentTimeMillis());
    }

    @AfterReturning("execution(* com.app.backend.controller..*(..))")
    public void afterReturn(JoinPoint joinPoint) {
        long endTime = System.currentTimeMillis();
        long executionTime = endTime - startTime.get();
        logger.info(joinPoint.getSignature() + " executed in " + executionTime + " milliseconds.");
    }


    @After("execution(* com.app.backend.controller..*(..))")
    public void after(JoinPoint joinPoint) {
        logger.info("Finished - " + joinPoint.getSignature());
    }

    @AfterThrowing(value = "execution(* com.app.backend.controller..*(..))", throwing = "ex")
    public void afterThrowing(JoinPoint joinPoint, Throwable ex) {
        logger.error("Exception in " + joinPoint.getSignature(), ex);
    }
}
