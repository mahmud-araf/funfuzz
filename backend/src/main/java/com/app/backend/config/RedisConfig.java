package com.app.backend.config;

import java.time.Duration;
import java.util.Collection;
import java.util.concurrent.Callable;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.CacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.cache.RedisCacheConfiguration;
import org.springframework.data.redis.cache.RedisCacheManager;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.jedis.JedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.RedisSerializationContext;
import org.springframework.data.redis.serializer.StringRedisSerializer;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.Cache;
import org.springframework.context.annotation.Primary;
import org.springframework.lang.NonNull;
import org.springframework.lang.Nullable;

@Configuration
@EnableCaching
public class RedisConfig {
    private static final Logger logger = LoggerFactory.getLogger("Redis Logger");

    @Value("${spring.data.redis.host:localhost}")
    private String redisHost;

    @Value("${spring.data.redis.port:6379}")
    private int redisPort;

    @Bean
    JedisConnectionFactory jedisConnectionFactory() {
        RedisStandaloneConfiguration redisStandaloneConfiguration = new RedisStandaloneConfiguration(redisHost, redisPort);
        redisStandaloneConfiguration.setDatabase(0);
        JedisConnectionFactory factory = new JedisConnectionFactory(redisStandaloneConfiguration);
        factory.afterPropertiesSet();
        return factory;
    }

    @Bean
    public RedisTemplate<String, Object> redisTemplate() {
        RedisTemplate<String, Object> template = new RedisTemplate<>();
        template.setConnectionFactory(jedisConnectionFactory());
        template.setKeySerializer(new StringRedisSerializer());
        template.setHashKeySerializer(new StringRedisSerializer());
        template.setHashValueSerializer(new GenericJackson2JsonRedisSerializer());
        template.setValueSerializer(new GenericJackson2JsonRedisSerializer());
        template.setEnableTransactionSupport(true);
        template.afterPropertiesSet();
        return template;
    }

    @Bean
    public RedisCacheConfiguration cacheConfiguration() {
        return RedisCacheConfiguration.defaultCacheConfig()
                .entryTtl(Duration.ofSeconds(60))
                .disableCachingNullValues()
                .serializeKeysWith(RedisSerializationContext.SerializationPair.fromSerializer(new StringRedisSerializer()))
                .serializeValuesWith(RedisSerializationContext.SerializationPair.fromSerializer(new GenericJackson2JsonRedisSerializer()));
    }

    @Bean
    @Primary
    public CacheManager cacheManager(JedisConnectionFactory jedisConnectionFactory) {
        RedisCacheManager cacheManager = RedisCacheManager.builder(jedisConnectionFactory)
                .cacheDefaults(cacheConfiguration())
                .transactionAware()
                .build();

        return new CacheManager() {
            @Override
            @NonNull
            public Cache getCache(@NonNull String name) {
                Cache cache = cacheManager.getCache(name);
                if (cache != null) {
                    return new LoggingCacheDecorator(cache);
                }
                return new LoggingCacheDecorator(cacheManager.getCache("default"));
            }

            @Override
            @NonNull
            public Collection<String> getCacheNames() {
                return cacheManager.getCacheNames();
            }
        };
    }

    private static class LoggingCacheDecorator implements Cache {
        private final Cache delegate;

        public LoggingCacheDecorator(Cache delegate) {
            this.delegate = delegate;
        }

        @Override
        @NonNull
        public String getName() {
            return delegate.getName();
        }

        @Override
        @NonNull
        public Object getNativeCache() {
            return delegate.getNativeCache();
        }

        @Override
        public ValueWrapper get(@NonNull Object key) {
            ValueWrapper value = delegate.get(key);
            if (value != null) {
                logger.info("Cache HIT for cache={}, key={}", getName(), key);
            } else {
                logger.info("Cache MISS for cache={}, key={}", getName(), key);
            }
            return value;
        }

        @Override
        public <T> T get(@NonNull Object key, @Nullable Class<T> type) {
            T value = delegate.get(key, type);
            if (value != null) {
                logger.info("Cache HIT for cache={}, key={}, type={}", getName(), key, type != null ? type.getName() : "null");
            } else {
                logger.info("Cache MISS for cache={}, key={}, type={}", getName(), key, type != null ? type.getName() : "null");
            }
            return value;
        }

        @Override
        public <T> T get(@NonNull Object key, @NonNull Callable<T> valueLoader) {
            try {
                T value = delegate.get(key, valueLoader);
                if (value != null) {
                    logger.info("Cache HIT for cache={}, key={}", getName(), key);
                } else {
                    logger.info("Cache MISS for cache={}, key={}", getName(), key);
                }
                return value;
            } catch (Exception e) {
                logger.error("Error loading cache value for cache={}, key={}", getName(), key, e);
                throw new ValueRetrievalException(key, valueLoader, e);
            }
        }

        @Override
        public void put(@NonNull Object key, @Nullable Object value) {
            logger.info("Cache PUT for cache={}, key={}", getName(), key);
            delegate.put(key, value);
        }

        @Override
        public void evict(@NonNull Object key) {
            logger.info("Cache EVICT for cache={}, key={}", getName(), key);
            delegate.evict(key);
        }

        @Override
        public void clear() {
            logger.info("Cache CLEAR for cache={}", getName());
            delegate.clear();
        }
    }
}
