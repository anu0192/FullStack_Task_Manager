package com.taskmanager.controller;

import com.taskmanager.model.dto.TaskDto;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

import java.util.Map;

@Controller
@RequiredArgsConstructor
public class WebSocketController {

    @MessageMapping("/tasks/update")
    @SendTo("/topic/tasks")
    public Map<String, Object> broadcastTaskUpdate(Map<String, Object> message) {
        return message;
    }

    @MessageMapping("/tasks/create")
    @SendTo("/topic/tasks")
    public Map<String, Object> broadcastTaskCreate(Map<String, Object> message) {
        return message;
    }
}

