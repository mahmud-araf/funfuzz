package com.app.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AppResponse {
    private String type;
    private String message;

    public static class Builder {
        private String type;
        private String message;

        public Builder type(String type) {
            this.type = type;
            return this;
        }

        public Builder message(String message) {
            this.message = message;
            return this;
        }

        public AppResponse build() {
            return new AppResponse(type, message);
        }
    }

    // Static method to access the builder
    public static Builder builder() {
        return new Builder();
    }
}