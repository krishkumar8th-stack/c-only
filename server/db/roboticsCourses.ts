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
      lesson('l2-led-resistor', 'level-2-electronics', 2, 'LEDs, Resistors & GPIO Loads', 'Drive an LED safely from a microcontroller.', 'choose a current-limiting resistor and control an LED', ['Microcontroller GPIO pins output logic high voltage.', 'Resistors limit current to protect LEDs from burning out.', 'Anode connects to signal, cathode to GND.'], 'pinMode(13, OUTPUT);\ndigitalWrite(13, HIGH);\ndelay(500);\ndigitalWrite(13, LOW);'),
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
      lesson('l5-hbridge', 'level-5-actuators', 5, 'H-Bridge & Direction Control', 'Reverse motor polarity electronically with an H-bridge.', 'command forward, reverse and stop states safely', ['H-bridge uses transistor switches to reverse current direction.', 'Logic pins determine direction while PWM pin controls speed.', 'Disabling logic pins halts motor rotation.'], 'digitalWrite(IN1, HIGH);\ndigitalWrite(IN2, LOW); // forward\n\n// reverse\ndigitalWrite(IN1, LOW);\ndigitalWrite(IN2, HIGH);'),
      lesson('l5-servo', 'level-5-actuators', 5, 'Servo Position Control', 'Use pulse-based control for a precise angle.', 'position a servo for steering, scanning or a gripper', ['Servos use PWM pulse duration to position internal gears.', 'Standard micro servos operate from 0 to 180 degrees.', 'Library functions convert angle degrees to microsecond pulses.'], '#include <Servo.h>\nServo arm;\narm.attach(9);\narm.write(90);'),
      lesson('l5-differential-drive', 'level-5-actuators', 5, 'Differential Drive', 'Combine two wheels to move, turn and pivot.', 'translate left/right wheel speeds into robot motion', ['Differential drive steers by varying left and right wheel speeds.', 'Equal speeds drive forward or backward in a straight line.', 'Opposite wheel directions pivot the robot in place.'], 'leftSpeed = 180;\nrightSpeed = 180; // forward\n\nleftSpeed = 100;\nrightSpeed = 200; // turn')
    ]
  },
  {
    id: 'level-6-communication', level: 6,
    title: 'Level 6: Communication & Robot Networking',
    tagline: 'Make robots talk: Serial, I2C, SPI, Bluetooth and Wi-Fi.',
    description: 'Learn reliable data exchange between controllers, sensors, computers and remote interfaces.',
    imageUrl: '/assets/images/esp32.jpg', iconName: 'Wifi',
    lessons: [
      lesson('l6-serial', 'level-6-communication', 6, 'UART Serial Communication', 'Debug and exchange text/data over serial.', 'send telemetry and commands through a serial connection', ['UART serial transmits characters sequentially using RX and TX.', 'Baud rate configures communication speed in bits per second.', 'Serial logs assist in real-time embedded debugging.'], 'Serial.begin(115200);\nSerial.println("ROBOT READY");'),
      lesson('l6-i2c', 'level-6-communication', 6, 'I2C Sensors & Displays', 'Connect multiple peripherals using addresses and SDA/SCL.', 'read a shared I2C bus and reason about device addresses', ['I2C uses SDA for data and SCL for clock.', 'Unique 7-bit addresses identify multiple slave devices on one bus.', 'Master device coordinates data read and write requests.'], '#include <Wire.h>\nWire.begin();\nWire.beginTransmission(0x3C);\nWire.endTransmission();'),
      lesson('l6-spi', 'level-6-communication', 6, 'SPI & Fast Peripherals', 'Understand clocked full-duplex communication for fast devices.', 'choose SPI when a peripheral needs higher throughput', ['SPI provides high-speed synchronous full-duplex transmission.', 'Uses MOSI, MISO, SCK, and CS pins.', 'Chip Select toggles active peripheral.'], 'SPI.begin();\ndigitalWrite(CS, LOW);\n// transfer data\ndigitalWrite(CS, HIGH);'),
      lesson('l6-wifi', 'level-6-communication', 6, 'Wi-Fi Telemetry', 'Send robot status to a local network.', 'publish sensor and motion data over Wi-Fi', ['Wi-Fi enables wireless telemetry streaming and remote control.', 'Microcontrollers join local networks via WPA2 authentication.', 'HTTP/Sockets stream real-time robot metrics.'], '#include <WiFi.h>\nWiFi.begin(ssid, password);\nwhile (WiFi.status() != WL_CONNECTED) delay(100);')
    ]
  },
  {
    id: 'level-7-embedded', level: 7,
    title: 'Level 7: Embedded Systems & Real-Time Control',
    tagline: 'Write responsive firmware with timing, state machines and fault handling.',
    description: 'Move beyond delay-based sketches into structured embedded control software.',
    imageUrl: '/assets/images/arduino_uno.jpg', iconName: 'Cpu',
    lessons: [
      lesson('l7-millis', 'level-7-embedded', 7, 'Non-Blocking Timing', 'Replace long delays with timestamp-based scheduling.', 'run multiple robot tasks without freezing the controller', ['millis() returns elapsed milliseconds since boot.', 'Timestamp comparisons schedule non-blocking recurring tasks.', 'Prevents delay() from blocking motor and sensor updates.'], 'unsigned long now = millis();\nif (now - last >= 100) {\n  last = now;\n  readSensors();\n}'),
      lesson('l7-state-machine', 'level-7-embedded', 7, 'Finite State Machines', 'Model robot behavior as explicit states and transitions.', 'design states such as IDLE, SEARCH, DRIVE and AVOID', ['State machines organize complex operational modes.', 'Transitions depend on sensor inputs and timers.', 'Guards prevent illegal state jumps.'], 'enum State { IDLE, DRIVE, AVOID };\nState state = IDLE;'),
      lesson('l7-interrupts', 'level-7-embedded', 7, 'Interrupts & Events', 'React quickly to external events without polling everything.', 'identify when an interrupt-driven design is appropriate', ['Hardware interrupts pause main execution loop immediately.', 'Used for encoder ticks, limit switches, and emergency stops.', 'Keep Interrupt Service Routines short and fast.'], 'volatile bool event = false;\nvoid onEvent() { event = true; }'),
      lesson('l7-faults', 'level-7-embedded', 7, 'Fault Detection & Safe Stop', 'Design robots that fail safely when sensors or motors misbehave.', 'detect invalid readings and enter a safe stop state', ['Fault detection catches sensor disconnects and over-current.', 'Safe state disables motor drivers immediately.', 'Serial telemetry reports fault status for diagnostics.'], 'if (sensorFault || overCurrent) {\n  stopMotors();\n  state = IDLE;\n}')
    ]
  },
  {
    id: 'level-8-computer-vision', level: 8,
    title: 'Level 8: Computer Vision & Robot Perception',
    tagline: 'Give robots visual perception with cameras, image processing and tracking.',
    description: 'Learn the pipeline from camera frames to useful robot decisions.',
    imageUrl: '/assets/images/hero_robot_lab_1789419858544.jpg', iconName: 'ScanEye',
    lessons: [
      lesson('l8-camera', 'level-8-computer-vision', 8, 'Camera & Image Pipeline', 'Understand frames, resolution, color and latency.', 'describe the stages from camera capture to a robot decision', ['Camera capture feeds image buffers for perception.', 'Resolution affects frame processing throughput.', 'Color space conversion aids object isolation.'], 'frame = camera.read();\nif (!frame.empty()) process(frame);', 'python'),
      lesson('l8-color', 'level-8-computer-vision', 8, 'Color Detection', 'Detect a target by thresholding its color range.', 'create a robust color mask for a simple tracking task', ['HSV color space separates hue from illumination.', 'Thresholding filters target pixels from background.', 'Contours identify target centroid coordinates.'], 'mask = cv2.inRange(hsv, lower, upper)', 'python'),
      lesson('l8-lines', 'level-8-computer-vision', 8, 'Line & Edge Detection', 'Extract road or guide lines from an image.', 'estimate a line position and convert it into a steering error', ['Canny edge detector isolates high gradient edges.', 'Hough transform detects linear path boundaries.', 'Centerline offset defines steering trajectory.'], 'edges = cv2.Canny(gray, 50, 150)', 'python'),
      lesson('l8-vision-control', 'level-8-computer-vision', 8, 'Vision-to-Motion Control', 'Close the loop from visual error to motor commands.', 'map image error to a smooth steering correction', ['Visual feedback loop drives angular velocity.', 'Proportional gain maps pixel error to turn angle.', 'Frame rate bounds response bandwidth.'], 'error = target_x - image_center\nturn = kp * error', 'python')
    ]
  },
  {
    id: 'level-10-ai-robotics', level: 10,
    title: 'Level 10: AI Robotics & Capstone Engineering',
    tagline: 'Combine perception, planning, control and embedded hardware into an intelligent robot.',
    description: 'Capstone level covering robot architecture, AI-assisted decisions, navigation, testing and deployment.',
    imageUrl: '/assets/images/autonomous_rover_3d_1789419871575.jpg', iconName: 'BrainCircuit',
    lessons: [
      lesson('l10-robot-architecture', 'level-10-ai-robotics', 10, 'Autonomous Robot Architecture', 'Design the complete sensing, compute, control and power stack.', 'partition a robot into reliable hardware and software subsystems', ['Modular architecture separates perception and actuation.', 'Decoupled modules prevent cascading failures.', 'Hardware abstraction layers enable portability.'], 'sensors -> perception -> planner -> controller -> actuators\n             ^---------------- feedback ----------------^'),
      lesson('l10-path-planning', 'level-10-ai-robotics', 10, 'Path Planning', 'Choose and execute routes around obstacles.', 'compare waypoint following and grid-based planning', ['Costmaps evaluate obstacle collision risks.', 'Waypoint tracking maintains continuous pathing.', 'Dynamic re-planning evades unforeseen obstacles.'], 'if (obstacleAhead) {\n  chooseSafeWaypoint();\n} else driveForward();'),
      lesson('l10-ai-decision', 'level-10-ai-robotics', 10, 'AI-Assisted Robot Decisions', 'Use learned or rule-based models without losing deterministic safety.', 'place an AI prediction inside a guarded robotics control loop', ['Deterministic safety checks override AI predictions.', 'Confidence thresholds prevent false positives.', 'Fallback states safeguard against model uncertainty.'], 'prediction = model(frame);\nif (confidence > 0.8) applyDecision(prediction);'),
      lesson('l10-capstone', 'level-10-ai-robotics', 10, 'Autonomous Rover Capstone', 'Integrate sensors, motors, communication, vision and safety.', 'build, test and document a complete autonomous rover', ['Complete system integration of perception and motion.', 'End-to-end testing verifies system stability.', 'Continuous telemetry logs real-time diagnostics.'], '// Final architecture\nreadSensors();\nperceive();\nplan();\ncontrol();\nlogTelemetry();', 'cpp', 45)
    ]
  }
];
