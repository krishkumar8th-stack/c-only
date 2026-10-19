import { Course } from '../../src/types/index.js';

const lesson = (
  id: string,
  courseId: string,
  level: number,
  title: string,
  summary: string,
  objective: string,
  theory: string[],
  codeSnippet: string,
  language = 'cpp',
  minutes = 25
) => ({
  id,
  courseId,
  level,
  title,
  summary,
  durationMinutes: minutes,
  learningObjective: objective,
  theory,
  diagramDescription: 'Visualize the signal flow from power and inputs through the controller to the actuator, then observe the feedback path.',
  codeSnippet,
  programmingLanguage: language,
  quiz: [
    { question: `What is the main idea in ${title}?`, options: ['Connect inputs, logic and outputs safely', 'Ignore power requirements', 'Use every pin at once', 'Skip testing'], correctIndex: 0, explanation: 'Robotics systems are built by connecting sensing, computation and actuation with safe power and repeatable testing.' },
    { question: 'What should you do before changing wiring?', options: ['Disconnect power', 'Increase voltage', 'Short the rails', 'Remove ground'], correctIndex: 0, explanation: 'Disconnecting power reduces the chance of damaging components while rewiring.' }
  ],
  challenge: {
    title: `${title} Lab Challenge`,
    prompt: `Build and test a small robotics subsystem that demonstrates ${objective.toLowerCase()}.`,
    starterCode: codeSnippet,
    expectedResult: 'The simulated subsystem behaves predictably and the serial output confirms the expected state.',
    hint: 'Start with one component, verify its signal, then add the next component.'
  }
});

export const SUPPLEMENTAL_ROBOTICS_COURSES: Course[] = [
  {
    id: 'level-2-electronics', level: 2,
    title: 'Level 2: Electronics & Circuits',
    tagline: 'Understand voltage, current, resistance, breadboards and safe power delivery.',
    description: 'Build the electrical foundation required to connect sensors, LEDs, motors and controllers without guesswork.',
    imageUrl: '/assets/images/breadboard.jpg', iconName: 'CircuitBoard',
    lessons: [
      lesson('l2-voltage-current', 'level-2-electronics', 2, 'Voltage, Current & Resistance', 'Learn the three electrical quantities behind every circuit.', 'calculate and reason about basic circuit behavior using Ohm’s law', ['Voltage is electrical potential difference.', 'Current is charge flow; resistance limits current.', 'Ohm’s law is V = I × R.'], 'float voltage = current * resistance;'),
      lesson('l2-breadboard', 'level-2-electronics', 2, 'Breadboard & Grounding', 'Map breadboard rails and build clean common-ground connections.', 'wire a simple circuit with correct rails and a shared ground', ['Terminal strips connect internally in groups.', 'Power rails distribute supply voltage.', 'All modules in a robot normally need a common reference ground.'], '// +5V -> rail\n// GND -> rail\n// Signal -> GPIO'),
      lesson('l2-led-resistor', 'level-2-electronics', 2, 'LEDs, Resistors & GPIO Loads', 'Drive an LED safely from a microcontroller.', 'choose a current-limiting resistor and control an LED', ['Microcontrollers can source limited current.', 'LEDs require a current-limiting resistor.', 'GPIO pins switch digital HIGH (5V/3.3V) and LOW (0V).'], 'pinMode(13, OUTPUT);\ndigitalWrite(13, HIGH);\ndelay(500);\ndigitalWrite(13, LOW);'),
      lesson('l2-power', 'level-2-electronics', 2, 'Power Budget & Protection', 'Learn why motors and logic electronics need different power considerations.', 'estimate a robot power budget and identify unsafe connections', ['Motors can draw high startup current.', 'Use suitable external motor power and a driver.', 'Never rely on a GPIO pin to power a motor.'], 'const int motorPowerLimit = 255;\n// Driver + external motor supply required')
    ]
  },
  {
    id: 'level-5-actuators', level: 5,
    title: 'Level 5: Motors, Servos & Motion',
    tagline: 'Turn software commands into controlled mechanical movement.',
    description: 'Master DC motors, PWM, H-bridges, servos and differential-drive motion.',
    imageUrl: '/assets/images/servo.jpg', iconName: 'Cog',
    lessons: [
      lesson('l5-dc-motor', 'level-5-actuators', 5, 'DC Motor Fundamentals', 'Understand speed, torque, polarity and current draw.', 'control a DC motor through a motor driver rather than a GPIO pin', ['A motor converts electrical energy into rotation.', 'Speed is commonly controlled with PWM.', 'A driver provides the current path and switching needed by the motor.'], 'analogWrite(ENA, 180);\ndigitalWrite(IN1, HIGH);\ndigitalWrite(IN2, LOW);'),
      lesson('l5-hbridge', 'level-5-actuators', 5, 'H-Bridge & Direction Control', 'Reverse motor polarity electronically with an H-bridge.', 'command forward, reverse and stop states safely', ['An H-bridge switches current direction across a motor.', 'Four switches/transistors form the H-bridge.', 'Never turn on top and bottom switches on the same side simultaneously (shoot-through).'], 'digitalWrite(IN1, HIGH);\ndigitalWrite(IN2, LOW); // forward\n\n// reverse\ndigitalWrite(IN1, LOW);\ndigitalWrite(IN2, HIGH);'),
      lesson('l5-servo', 'level-5-actuators', 5, 'Servo Position Control', 'Use pulse-based control for a precise angle.', 'position a servo for steering, scanning or a gripper', ['Servos contain a motor, gear set, potentiometer and control board.', 'PWM pulse duration determines target angle.', 'Standard RC servos move from 0 to 180 degrees.'], '#include <Servo.h>\nServo arm;\narm.attach(9);\narm.write(90);'),
      lesson('l5-differential-drive', 'level-5-actuators', 5, 'Differential Drive', 'Combine two wheels to move, turn and pivot.', 'translate left/right wheel speeds into robot motion', ['Differential drive relies on independently driven wheels.', 'Equal wheel speeds produce straight motion.', 'Different wheel speeds cause the robot to turn or pivot.'], 'leftSpeed = 180;\nrightSpeed = 180; // forward\n\nleftSpeed = 100;\nrightSpeed = 200; // turn')
    ]
  },
  {
    id: 'level-6-communication', level: 6,
    title: 'Level 6: Communication & Robot Networking',
    tagline: 'Make robots talk: Serial, I2C, SPI, Bluetooth and Wi-Fi.',
    description: 'Learn reliable data exchange between controllers, sensors, computers and remote interfaces.',
    imageUrl: '/assets/images/esp32.jpg', iconName: 'Wifi',
    lessons: [
      lesson('l6-serial', 'level-6-communication', 6, 'UART Serial Communication', 'Debug and exchange text/data over serial.', 'send telemetry and commands through a serial connection', ['UART is asynchronous serial communication using TX and RX.', 'Baud rate must match on sender and receiver.', 'Ground pins must be connected for reliable signals.'], 'Serial.begin(115200);\nSerial.println("ROBOT READY");'),
      lesson('l6-i2c', 'level-6-communication', 6, 'I2C Sensors & Displays', 'Connect multiple peripherals using addresses and SDA/SCL.', 'read a shared I2C bus and reason about device addresses', ['I2C uses two lines: SDA (data) and SCL (clock).', 'Multiple devices share the bus via unique 7-bit addresses.', 'Pull-up resistors keep SDA and SCL HIGH when idle.'], '#include <Wire.h>\nWire.begin();\nWire.beginTransmission(0x3C);\nWire.endTransmission();'),
      lesson('l6-spi', 'level-6-communication', 6, 'SPI & Fast Peripherals', 'Understand clocked full-duplex communication for fast devices.', 'choose SPI when a peripheral needs higher throughput', ['SPI uses MOSI, MISO, SCK and Chip Select (CS) lines.', 'It supports high speeds and full-duplex transmission.', 'Each slave device requires a dedicated CS line.'], 'SPI.begin();\ndigitalWrite(CS, LOW);\n// transfer data\ndigitalWrite(CS, HIGH);'),
      lesson('l6-wifi', 'level-6-communication', 6, 'Wi-Fi Telemetry', 'Send robot status to a local network.', 'publish sensor and motion data over Wi-Fi', ['Wi-Fi enables wireless telemetry and remote control.', 'ESP32 includes built-in Wi-Fi and Bluetooth.', 'WebSockets or MQTT are commonly used for real-time robot data.'], '#include <WiFi.h>\nWiFi.begin(ssid, password);\nwhile (WiFi.status() != WL_CONNECTED) delay(100);')
    ]
  },
  {
    id: 'level-7-embedded', level: 7,
    title: 'Level 7: Embedded Systems & Real-Time Control',
    tagline: 'Write responsive firmware with timing, state machines and fault handling.',
    description: 'Move beyond delay-based sketches into structured embedded control software.',
    imageUrl: '/assets/images/arduino_uno.jpg', iconName: 'Cpu',
    lessons: [
      lesson('l7-millis', 'level-7-embedded', 7, 'Non-Blocking Timing', 'Replace long delays with timestamp-based scheduling.', 'run multiple robot tasks without freezing the controller', ['delay() blocks execution and delays response to sensors.', 'millis() tracks elapsed time since board boot.', 'Compare current time to last execution time to schedule tasks.'], 'unsigned long now = millis();\nif (now - last >= 100) {\n  last = now;\n  readSensors();\n}'),
      lesson('l7-state-machine', 'level-7-embedded', 7, 'Finite State Machines', 'Model robot behavior as explicit states and transitions.', 'design states such as IDLE, SEARCH, DRIVE and AVOID', ['State machines clarify complex logic.', 'The robot is in exactly one state at a time.', 'Transitions occur based on sensor inputs or timeout events.'], 'enum State { IDLE, DRIVE, AVOID };\nState state = IDLE;'),
      lesson('l7-interrupts', 'level-7-embedded', 7, 'Interrupts & Events', 'React quickly to external events without polling everything.', 'identify when an interrupt-driven design is appropriate', ['Interrupts pause main program execution to handle urgent events immediately.', 'Keep Interrupt Service Routines (ISRs) short and fast.', 'Variables shared with ISRs must be marked volatile.'], 'volatile bool event = false;\nvoid onEvent() { event = true; }'),
      lesson('l7-faults', 'level-7-embedded', 7, 'Fault Detection & Safe Stop', 'Design robots that fail safely when sensors or motors misbehave.', 'detect invalid readings and enter a safe stop state', ['Robots must gracefully handle hardware/sensor failures.', 'Implement watchdogs and range checks on inputs.', 'Transition to safe state (stop motors, signal error) on fault.'], 'if (sensorFault || overCurrent) {\n  stopMotors();\n  state = IDLE;\n}')
    ]
  },
  {
    id: 'level-8-computer-vision', level: 8,
    title: 'Level 8: Computer Vision & Robot Perception',
    tagline: 'Give robots visual perception with cameras, image processing and tracking.',
    description: 'Learn the pipeline from camera frames to useful robot decisions.',
    imageUrl: '/assets/images/hero_robot_lab_1789419858544.jpg', iconName: 'ScanEye',
    lessons: [
      lesson('l8-camera', 'level-8-computer-vision', 8, 'Camera & Image Pipeline', 'Understand frames, resolution, color and latency.', 'describe the stages from camera capture to a robot decision', ['Camera sensors stream frames at set frame rates.', 'Resolution affects processing latency directly.', 'Images are represented as multi-channel numerical matrices.'], 'frame = camera.read();\nif (!frame.empty()) process(frame);', 'python'),
      lesson('l8-color', 'level-8-computer-vision', 8, 'Color Detection', 'Detect a target by thresholding its color range.', 'create a robust color mask for a simple tracking task', ['HSV color space separates hue from lighting intensity.', 'Color thresholding creates binary masks of target objects.', 'Morphological operations remove noise from binary masks.'], 'mask = cv2.inRange(hsv, lower, upper)', 'python'),
      lesson('l8-lines', 'level-8-computer-vision', 8, 'Line & Edge Detection', 'Extract road or guide lines from an image.', 'estimate a line position and convert it into a steering error', ['Edge detection highlights rapid intensity changes.', 'Canny edge detector produces clean, thin edges.', 'Hough transform identifies lines from edge pixels.'], 'edges = cv2.Canny(gray, 50, 150)', 'python'),
      lesson('l8-vision-control', 'level-8-computer-vision', 8, 'Vision-to-Motion Control', 'Close the loop from visual error to motor commands.', 'map image error to a smooth steering correction', ['Visual feedback enables line following and object tracking.', 'Target offset from image center acts as control error.', 'Proportional control smoothly adjusts wheel speeds.'], 'error = target_x - image_center\nturn = kp * error', 'python')
    ]
  },
  {
    id: 'level-10-ai-robotics', level: 10,
    title: 'Level 10: AI Robotics & Capstone Engineering',
    tagline: 'Combine perception, planning, control and embedded hardware into an intelligent robot.',
    description: 'Capstone level covering robot architecture, AI-assisted decisions, navigation, testing and deployment.',
    imageUrl: '/assets/images/autonomous_rover_3d_1789419871575.jpg', iconName: 'BrainCircuit',
    lessons: [
      lesson('l10-robot-architecture', 'level-10-ai-robotics', 10, 'Autonomous Robot Architecture', 'Design the complete sensing, compute, control and power stack.', 'partition a robot into reliable hardware and software subsystems', ['Robots layer perception, planning, and control.', 'Hardware and software modularity simplifies debugging.', 'Closed-loop feedback ensures real-world execution matches commands.'], 'sensors -> perception -> planner -> controller -> actuators\n             ^---------------- feedback ----------------^'),
      lesson('l10-path-planning', 'level-10-ai-robotics', 10, 'Path Planning', 'Choose and execute routes around obstacles.', 'compare waypoint following and grid-based planning', ['Path planning calculates collision-free trajectories.', 'Local planners avoid immediate obstacles.', 'Global planners chart routes using maps or waypoints.'], 'if (obstacleAhead) {\n  chooseSafeWaypoint();\n} else driveForward();'),
      lesson('l10-ai-decision', 'level-10-ai-robotics', 10, 'AI-Assisted Robot Decisions', 'Use learned or rule-based models without losing deterministic safety.', 'place an AI prediction inside a guarded robotics control loop', ['AI models process complex high-dimensional inputs.', 'Deterministic safety bounds must wrap AI outputs.', 'Fallback logic protects the robot if confidence is low.'], 'prediction = model(frame);\nif (confidence > 0.8) applyDecision(prediction);'),
      lesson('l10-capstone', 'level-10-ai-robotics', 10, 'Autonomous Rover Capstone', 'Integrate sensors, motors, communication, vision and safety.', 'build, test and document a complete autonomous rover', ['System integration tests all hardware and software modules together.', 'End-to-end testing reveals real-world timing and hardware edge cases.', 'Documenting architecture and failure modes completes rover design.'], '// Final architecture\nreadSensors();\nperceive();\nplan();\ncontrol();\nlogTelemetry();', 'cpp', 45)
    ]
  }
];
