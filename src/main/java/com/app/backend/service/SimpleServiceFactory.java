package com.app.backend.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;


import org.springframework.stereotype.Component;

@Component
public class SimpleServiceFactory {

    private final Map<String, BasicService> serviceMap = new HashMap<>();


    public SimpleServiceFactory(List<BasicService> services) {
        for (BasicService service : services) {
            serviceMap.put(service.getServiceName(), service);
        }
    }

    public BasicService getService(String serviceName) throws NoSuchElementException {
        if (!serviceMap.containsKey(serviceName)) {
            throw new NoSuchElementException("Service not found: " + serviceName);
        }
        return serviceMap.get(serviceName);
    }

}
