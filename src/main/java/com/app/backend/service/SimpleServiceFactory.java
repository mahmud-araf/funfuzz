package com.app.backend.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

import org.springframework.aop.support.AopUtils;
import org.springframework.stereotype.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component
public class SimpleServiceFactory {
    private static final Logger logger = LoggerFactory.getLogger("Factory Logger");
    private final Map<Class<?>, BasicService> serviceMap = new HashMap<>();

    public SimpleServiceFactory(List<BasicService> services) {
        logger.info("Initializing SimpleServiceFactory with {} services", services.size());
        for (BasicService service : services) {
            Class<?> serviceClass = AopUtils.getTargetClass(service);
            logger.info("Registering service: {} (Actual class: {})", 
                serviceClass.getSimpleName(), 
                service.getClass().getSimpleName());
            serviceMap.put(serviceClass, service);
        }
    }

    @SuppressWarnings("unchecked")
    public <T extends BasicService> T getService(Class<T> serviceClass) throws NoSuchElementException {
        logger.debug("Requesting service of type: {}", serviceClass.getSimpleName());
        if (!serviceMap.containsKey(serviceClass)) {
            logger.error("Service not found: {}. Available services: {}", 
                serviceClass.getSimpleName(), 
                serviceMap.keySet().stream()
                    .map(Class::getSimpleName)
                    .toList());
            throw new NoSuchElementException("Service not found: " + serviceClass.getSimpleName());
        }
        return (T) serviceMap.get(serviceClass);
    }
}
